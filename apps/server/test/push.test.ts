// Push notifications (ADR-0036): the phone of a session registers its Expo
// token, the push channel sends each alert to the phones of the people who
// see the vehicle, and what Expo answers takes away the phones that no longer
// receive. Expo is a local server here: nothing goes out to the internet.
import { randomUUID } from "node:crypto";
import http from "node:http";
import type { AddressInfo } from "node:net";
import type { AccountNotification, Delivery } from "@opengps/shared";
import { type Message, sendPushBatch } from "../src/core/channels";
import { checkReceipts } from "../src/core/push";
import type { Mailer } from "../src/mail";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { type Harness, type TestUser, createHarness, traccarRow } from "./harness";

let h: Harness;
let ana: TestUser;

const as = (cookie: string) => ({ cookie });
const KNOTS = 1 / 1.852;
const token = (name: string) => `ExponentPushToken[${name}-0123456789]`;

/** A message as Expo receives it: to one phone or to several. */
interface ExpoMessage {
  to: string | string[];
  title: string;
  body: string;
  channelId?: string;
  data: Record<string, unknown>;
}
/** Each request to send, as Expo received it. */
const requests: ExpoMessage[][] = [];
/** Each phone Expo was asked to notify, with what it got. */
const sent: (ExpoMessage & { to: string })[] = [];
/** The ticket Expo gave each phone. */
const ticketOf = new Map<string, string>();
const askedReceipts: string[][] = [];
/** Tokens Expo says are no longer registered when sending. */
const goneOnSend = new Set<string>();
/** Tokens of another build of the app, with another Expo project: Expo does not take them in one request with the rest. */
const otherProject = new Set<string>();
/** Expo is down. */
let down = false;
/** The receipts Expo has ready, by ticket. */
const receipts: Record<string, unknown> = {};
let expo: http.Server;

beforeAll(async () => {
  h = await createHarness();
  ana = await h.signUp("Ana Push");
  expo = http.createServer((request, response) => {
    let body = "";
    request.on("data", (chunk: Buffer) => (body += chunk.toString("utf8")));
    request.on("end", () => {
      const json = JSON.parse(body || "{}") as unknown;
      const reply = (answer: unknown, code = 200) => {
        response.statusCode = code;
        response.setHeader("content-type", "application/json");
        response.end(JSON.stringify(answer));
      };
      const refuse = (code: string, message: string) => reply({ errors: [{ code, message }] }, code === "INTERNAL_SERVER_ERROR" ? 503 : 400);
      if (request.url === "/--/api/v2/push/send") {
        if (down) return refuse("INTERNAL_SERVER_ERROR", "Expo no responde");
        const messages = (Array.isArray(json) ? json : [json]) as ExpoMessage[];
        requests.push(messages);
        const phones = messages.flatMap((m) => (Array.isArray(m.to) ? m.to : [m.to]).map((to) => ({ ...m, to })));
        if (phones.length > 100) return refuse("PUSH_TOO_MANY_NOTIFICATIONS", "You are trying to send more than 100 push notifications in one request.");
        if (phones.some((p) => otherProject.has(p.to)) && phones.some((p) => !otherProject.has(p.to))) {
          return refuse("PUSH_TOO_MANY_EXPERIENCE_IDS", "All push notification messages in the same request must be for the same project.");
        }
        sent.push(...phones);
        return reply({
          data: phones.map(({ to }) => {
            if (goneOnSend.has(to)) return { status: "error", message: `"${to}" is not a registered push notification recipient`, details: { error: "DeviceNotRegistered" } };
            const id = randomUUID();
            ticketOf.set(to, id);
            return { status: "ok", id };
          }),
        });
      }
      if (request.url === "/--/api/v2/push/getReceipts") {
        const ids = (json as { ids: string[] }).ids;
        askedReceipts.push(ids);
        return reply({ data: Object.fromEntries(ids.filter((id) => id in receipts).map((id) => [id, receipts[id]])) });
      }
      response.statusCode = 404;
      response.end();
    });
  });
  await new Promise<void>((done) => expo.listen(0, "127.0.0.1", done));
  h.config.providers.expo = `http://127.0.0.1:${(expo.address() as AddressInfo).port}`;
});
afterAll(async () => {
  await new Promise((done) => expo?.close(done));
  await h?.close();
});
beforeEach(() => {
  requests.length = 0;
  sent.length = 0;
  askedReceipts.length = 0;
  goneOnSend.clear();
  otherProject.clear();
  down = false;
});

/** Another session of the same person: the phone where they signed in to the app. */
async function phoneSession(user: TestUser): Promise<string> {
  const login = await h.request("POST", "/api/auth/sign-in/email", { body: { email: user.email, password: user.password } });
  expect(login.status).toBe(200);
  const setCookie = login.headers["set-cookie"] as string | string[] | undefined;
  return (Array.isArray(setCookie) ? setCookie : setCookie ? [setCookie] : []).map((c) => c.split(";")[0]).join("; ");
}
const register = (cookie: string, body: unknown) => h.request("PUT", "/api/me/push", { ...as(cookie), body });
const tokensOf = async (userId: string) =>
  (await h.db.core.query<{ token: string }>(`SELECT token FROM gps.push_devices WHERE user_id = $1 ORDER BY token`, [userId])).rows.map((r) => r.token);

let clock = 0;
const T0 = Date.now() - 6 * 3_600_000;
async function addVehicle(user: TestUser, name: string) {
  const uniqueId = h.uniqueId();
  const res = await h.request("POST", "/api/vehicles", { ...as(user.cookie), body: { name, uniqueId, modelId: "h02" } });
  expect(res.status, JSON.stringify(res.json)).toBe(201);
  return { id: res.json.vehicle.id as string, deviceId: h.traccar.devices.get(uniqueId) as number };
}
/** The vehicle speeds once: with a speed alert, that is one event that calls for attention. */
async function speed(vehicle: { deviceId: number }) {
  const rows = [0, 95, 0].map((kmh) => traccarRow(vehicle.deviceId, { fix: new Date(T0 + (clock += 10_000)), knots: kmh * KNOTS }));
  await h.ingestFrom(rows).tick();
  await h.settle();
}
async function notify(user: TestUser, body: Record<string, unknown>) {
  const res = await h.request("POST", "/api/notifications", { ...as(user.cookie), body });
  expect(res.status, JSON.stringify(res.json)).toBe(201);
  return (res.json.notifications as AccountNotification[]).find((n) => n.name === body.name) as AccountNotification;
}
async function join(owner: TestUser, name: string, role: string, vehicles: string[]): Promise<TestUser> {
  const person = await h.signUp(name);
  const invited = await h.request("POST", "/api/members/invitations", { ...as(owner.cookie), body: { email: person.email, role, groups: [], vehicles } });
  expect(invited.status, JSON.stringify(invited.json)).toBe(201);
  expect((await h.request("POST", `/api/invitations/${invited.json.invitation.id}/accept`, as(person.cookie))).status).toBe(204);
  return person;
}

describe("the phones that receive push notifications", () => {
  it("a phone registers with its session, the token never comes back, and signing out takes it away", async () => {
    expect((await h.request("PUT", "/api/me/push", { body: { token: token("sin-sesion"), platform: "ios" } })).status).toBe(401);
    const phone = await phoneSession(ana);
    expect((await register(phone, { token: "un-token-cualquiera", platform: "ios" })).status).toBe(400);
    expect((await register(phone, { token: token("ana"), platform: "windows" })).status).toBe(400);
    expect((await register(phone, { token: token("ana"), platform: "ios" })).status).toBe(204);
    // Registering again is the same phone.
    expect((await register(phone, { token: token("ana"), platform: "ios" })).status).toBe(204);
    expect(await tokensOf(ana.userId)).toEqual([token("ana")]);
    // Nothing the person can read carries the token.
    const me = await h.request("GET", "/api/me", as(phone));
    expect(JSON.stringify(me.json)).not.toContain("ExponentPushToken");

    // A phone that now belongs to someone else follows its new session.
    const beto = await h.signUp("Beto Push");
    expect((await register(beto.cookie, { token: token("ana"), platform: "android" })).status).toBe(204);
    expect(await tokensOf(ana.userId)).toEqual([]);
    expect(await tokensOf(beto.userId)).toEqual([token("ana")]);

    // Turning notifications off in the app takes away only the phone of that session.
    expect((await register(phone, { token: token("ana-2"), platform: "ios" })).status).toBe(204);
    expect((await h.request("DELETE", "/api/me/push", as(ana.cookie))).status).toBe(204);
    expect(await tokensOf(ana.userId)).toEqual([token("ana-2")]);
    expect((await h.request("DELETE", "/api/me/push", as(phone))).status).toBe(204);
    expect(await tokensOf(ana.userId)).toEqual([]);

    // Signing out on the phone, however it happens, takes its token with the session.
    expect((await register(phone, { token: token("ana-3"), platform: "ios" })).status).toBe(204);
    expect((await h.request("POST", "/api/auth/sign-out", { cookie: phone, body: {} })).status).toBe(200);
    expect(await tokensOf(ana.userId)).toEqual([]);
  });
});

describe("the push channel", () => {
  it("an alert reaches the phones of whoever sees the vehicle, once per phone, and the log names the person, not the token", async () => {
    const car = await addVehicle(ana, "Camión push");
    const other = await addVehicle(ana, "Otro camión push");
    expect((await h.request("POST", "/api/alerts", { ...as(ana.cookie), body: { name: "Límite push", type: "speeding", params: { limitKmh: 80, seconds: 0 } } })).status).toBe(201);
    const phone = await phoneSession(ana);
    expect((await register(phone, { token: token("ana-telefono"), platform: "ios" })).status).toBe(204);
    // A reader who only sees the other vehicle has the app too: nothing about this one reaches them.
    const reader = await join(ana, "Lectora de otro", "viewer", [other.id]);
    expect((await register(reader.cookie, { token: token("lectora"), platform: "android" })).status).toBe(204);
    // A phone whose session already expired is not written to.
    const old = await phoneSession(ana);
    expect((await register(old, { token: token("ana-vieja"), platform: "android" })).status).toBe(204);
    await h.db.core.query(`UPDATE auth.session SET "expiresAt" = now() - interval '1 minute' WHERE id = (SELECT session_id FROM gps.push_devices WHERE token = $1)`, [
      token("ana-vieja"),
    ]);

    await notify(ana, { name: "Push a todos", channel: "push", everyone: true });
    await speed(car);

    expect(sent.map((m) => m.to)).toEqual([token("ana-telefono")]);
    expect(sent[0]).toMatchObject({ title: "Camión push: exceso de velocidad", channelId: "alerts", data: { type: "speeding", vehicleId: car.id } });
    expect(sent[0]?.body).toContain("iba a 95 km/h con un límite de 80 km/h");
    expect(typeof sent[0]?.data.eventId).toBe("number");

    const log = (await h.request("GET", "/api/notifications/deliveries", as(ana.cookie))).json.deliveries as Delivery[];
    expect(log.find((d) => d.channel === "push")).toMatchObject({ to: "Ana Push · iPhone", status: "ok", attempts: 1 });
    expect(JSON.stringify(log)).not.toContain("ExponentPushToken");
    // Expo's ticket waits for its receipt.
    const ticket = await h.db.core.query<{ token: string }>(`SELECT token FROM gps.push_tickets WHERE id = $1`, [ticketOf.get(token("ana-telefono"))]);
    expect(ticket.rows[0]?.token).toBe(token("ana-telefono"));
  });

  it("«Probar» says nobody has the app until someone allows notifications, and then reaches their phones", async () => {
    const carla = await h.signUp("Carla Push");
    const n = await notify(carla, { name: "Push de prueba", channel: "push", everyone: true });
    const before = await h.request("POST", `/api/notifications/${n.id}/test`, as(carla.cookie));
    expect(before.status).toBe(400);
    expect(before.json.error.message).toBe("Nadie de este aviso tiene la app móvil con los avisos permitidos en su teléfono");

    expect((await register(carla.cookie, { token: token("carla"), platform: "android" })).status).toBe(204);
    const after = await h.request("POST", `/api/notifications/${n.id}/test`, as(carla.cookie));
    expect(after.status, JSON.stringify(after.json)).toBe(200);
    expect(sent.map((m) => m.to)).toEqual([token("carla")]);
    expect((after.json.deliveries as Delivery[])[0]).toMatchObject({ to: "Carla Push · Android", status: "ok" });
  });

  it("a phone Expo says is gone is taken away, when sending or when its receipt arrives", async () => {
    const dani = await h.signUp("Dani Push");
    const car = await addVehicle(dani, "Camión de Dani");
    expect((await h.request("POST", "/api/alerts", { ...as(dani.cookie), body: { name: "Límite de Dani", type: "speeding", params: { limitKmh: 80, seconds: 0 } } })).status).toBe(201);
    await notify(dani, { name: "Push de Dani", channel: "push", everyone: true });
    const phone = await phoneSession(dani);
    expect((await register(dani.cookie, { token: token("dani-borrada"), platform: "ios" })).status).toBe(204);
    expect((await register(phone, { token: token("dani-buena"), platform: "android" })).status).toBe(204);

    // When sending: Expo already knows the first one is gone. It is not tried again.
    goneOnSend.add(token("dani-borrada"));
    await speed(car);
    expect(sent.map((m) => m.to).sort()).toEqual([token("dani-borrada"), token("dani-buena")]);
    expect(await tokensOf(dani.userId)).toEqual([token("dani-buena")]);
    const log = (await h.request("GET", "/api/notifications/deliveries", as(dani.cookie))).json.deliveries as Delivery[];
    expect(log.find((d) => d.to === "Dani Push · iPhone")).toMatchObject({ status: "failed", attempts: 1 });

    // When the receipt arrives: Apple or Google said the other one is gone too.
    const ticket = ticketOf.get(token("dani-buena")) as string;
    expect((await h.db.core.query(`SELECT 1 FROM gps.push_tickets WHERE id = $1 AND token = $2`, [ticket, token("dani-buena")])).rowCount).toBe(1);
    // Before its time, the receipt is not asked for.
    expect(await checkReceipts({ db: h.db, config: h.config })).toBe(0);
    expect(askedReceipts.flat()).not.toContain(ticket);
    // Once ready but not answered yet, the ticket waits for the next pass.
    const later = Date.now() + 16 * 60_000;
    expect(await checkReceipts({ db: h.db, config: h.config }, later)).toBe(0);
    expect(askedReceipts.flat()).toContain(ticket);
    receipts[ticket] = { status: "error", message: "The device is not registered", details: { error: "DeviceNotRegistered" } };
    expect(await checkReceipts({ db: h.db, config: h.config }, later)).toBe(1);
    expect(await tokensOf(dani.userId)).toEqual([]);
    expect((await h.db.core.query(`SELECT 1 FROM gps.push_tickets WHERE id = $1`, [ticket])).rowCount).toBe(0);
  });
});

describe("sending to many phones", () => {
  it("reads many receipts in one request, however long Expo's answer is", async () => {
    const ids = Array.from({ length: 300 }, () => randomUUID());
    await h.db.core.query(
      `INSERT INTO gps.push_tickets (id, token, created_at) SELECT id, $2, now() - interval '20 minutes' FROM unnest($1::text[]) AS id`,
      [ids, token("muchos-recibos")],
    );
    for (const id of ids) receipts[id] = { status: "ok" };
    expect(await checkReceipts({ db: h.db, config: h.config })).toBe(0);
    expect((await h.db.core.query(`SELECT 1 FROM gps.push_tickets WHERE id = ANY($1::text[])`, [ids])).rowCount).toBe(0);
  });

  it("a notice for a group goes in one request: one message per language, with all the phones that get it, and each phone keeps its own retries", async () => {
    const eva = await h.signUp("Eva Push");
    const car = await addVehicle(eva, "Camión de Eva");
    const van = await addVehicle(eva, "Furgoneta de Eva");
    expect((await h.request("POST", "/api/alerts", { ...as(eva.cookie), body: { name: "Límite de Eva", type: "speeding", params: { limitKmh: 80, seconds: 0 } } })).status).toBe(201);
    await notify(eva, { name: "Push al grupo", channel: "push", everyone: true });
    const fer = await join(eva, "Fer Push", "viewer", [car.id, van.id]);
    expect((await h.request("PUT", "/api/me/settings", { ...as(fer.cookie), body: { language: "en" } })).status).toBe(204);
    expect((await register(eva.cookie, { token: token("eva-1"), platform: "ios" })).status).toBe(204);
    expect((await register(await phoneSession(eva), { token: token("eva-2"), platform: "android" })).status).toBe(204);
    expect((await register(fer.cookie, { token: token("fer"), platform: "android" })).status).toBe(204);

    await speed(car);
    expect(requests).toHaveLength(1);
    const [es, en] = requests[0] as ExpoMessage[];
    expect(es).toMatchObject({ to: [token("eva-1"), token("eva-2")], title: "Camión de Eva: exceso de velocidad" });
    expect(en?.to).toBe(token("fer"));
    expect(en?.title).not.toBe(es?.title);
    expect(en?.data).toEqual(es?.data);
    const log = async (title: string) =>
      ((await h.request("GET", "/api/notifications/deliveries", as(eva.cookie))).json.deliveries as Delivery[]).filter((d) => d.title.startsWith(title));
    expect((await log("Camión de Eva")).map((d) => [d.to, d.status]).sort()).toEqual([
      ["Eva Push · Android", "ok"],
      ["Eva Push · iPhone", "ok"],
      ["Fer Push · Android", "ok"],
    ]);
    const phones = [token("eva-1"), token("eva-2"), token("fer")];
    const stored = await h.db.core.query<{ id: string; token: string }>(`SELECT id, token FROM gps.push_tickets WHERE id = ANY($1::text[]) ORDER BY token`, [
      phones.map((phone) => ticketOf.get(phone)),
    ]);
    expect(stored.rows.map((r) => [r.token, r.id])).toEqual(phones.map((phone) => [phone, ticketOf.get(phone)]));

    // Expo does not answer: each phone waits for its retry, and they go out together again.
    down = true;
    await speed(van);
    expect((await log("Furgoneta de Eva")).map((d) => [d.status, d.attempts])).toEqual([
      ["pending", 1],
      ["pending", 1],
      ["pending", 1],
    ]);
    down = false;
    await h.outbox.deliverDue(Date.now() + 2 * 60_000);
    expect(requests).toHaveLength(2);
    expect((requests[1] as ExpoMessage[]).map((m) => m.to)).toEqual([[token("eva-1"), token("eva-2")], token("fer")]);
    expect((await log("Furgoneta de Eva")).map((d) => [d.status, d.attempts])).toEqual([
      ["ok", 2],
      ["ok", 2],
      ["ok", 2],
    ]);
  });

  const deps = () => ({ config: h.config, mailer: {} as Mailer, outbound: { allowInternal: true } });
  const message = (title: string): Message => ({ title, body: "Detalle", action: null, language: "es", data: { type: "speeding", event: { id: 7, vehicleId: "v-1" } } });

  it("goes in requests of up to 100 phones, and each phone gets its own ticket back", async () => {
    const items = Array.from({ length: 230 }, (_, i) => ({ target: token(`lote-${i}`), message: message(i % 3 === 1 ? "Otro aviso" : "Un aviso") }));
    const results = await sendPushBatch(deps(), items);
    const phonesIn = (r: ExpoMessage[]) => r.reduce((n, m) => n + (Array.isArray(m.to) ? m.to.length : 1), 0);
    expect(requests.map(phonesIn)).toEqual([100, 100, 30]);
    // In each request, one message per notification, with all its phones.
    expect(requests.map((r) => r.map((m) => m.title).sort())).toEqual([
      ["Otro aviso", "Un aviso"],
      ["Otro aviso", "Un aviso"],
      ["Otro aviso", "Un aviso"],
    ]);
    expect(results.map((r) => r.receipt)).toEqual(items.map((i) => ticketOf.get(i.target)));
    expect(results.every((r) => r.error === null)).toBe(true);
  });

  it("says what happened to each phone when Expo refuses one, the whole request, or the phones of another app", async () => {
    const [a, b, gone, other] = [token("lote-a"), token("lote-b"), token("lote-borrado"), token("otra-app")];
    goneOnSend.add(gone);
    let results = await sendPushBatch(deps(), [a, gone, b].map((target) => ({ target, message: message("Un aviso") })));
    expect(requests.map((r) => r.map((m) => m.to))).toEqual([[[a, gone, b]]]);
    expect(results[0]).toMatchObject({ error: null, receipt: ticketOf.get(a) });
    expect(results[1]).toMatchObject({ gone: true, final: true });
    expect(results[2]).toMatchObject({ error: null, receipt: ticketOf.get(b) });

    // A phone of another build of the app cannot go with the rest: each one goes alone.
    requests.length = 0;
    otherProject.add(other);
    results = await sendPushBatch(deps(), [a, other].map((target) => ({ target, message: message("Un aviso") })));
    expect(requests.map((r) => r.map((m) => m.to))).toEqual([[[a, other]], [a], [other]]);
    expect(results.map((r) => r.receipt)).toEqual([ticketOf.get(a), ticketOf.get(other)]);

    // Expo does not answer: every phone says why, and nothing is thrown.
    down = true;
    results = await sendPushBatch(deps(), [a, b].map((target) => ({ target, message: message("Un aviso") })));
    expect(results).toEqual([
      { code: 503, error: "Expo no responde" },
      { code: 503, error: "Expo no responde" },
    ]);

    // With the channel turned off, nothing goes out.
    requests.length = 0;
    h.config.channels.push.enabled = false;
    try {
      results = await sendPushBatch(deps(), [{ target: a, message: message("Un aviso") }]);
    } finally {
      h.config.channels.push.enabled = true;
    }
    expect(requests).toEqual([]);
    expect(results[0]?.error).not.toBeNull();
  });
});
