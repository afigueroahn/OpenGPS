// Push notifications (ADR-0036): the phone of a session registers its Expo
// token, the push channel sends each alert to the phones of the people who
// see the vehicle, and what Expo answers takes away the phones that no longer
// receive. Expo is a local server here: nothing goes out to the internet.
import http from "node:http";
import type { AddressInfo } from "node:net";
import type { AccountNotification, Delivery } from "@opengps/shared";
import { checkReceipts } from "../src/core/push";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { type Harness, type TestUser, createHarness, traccarRow } from "./harness";

let h: Harness;
let ana: TestUser;

const as = (cookie: string) => ({ cookie });
const KNOTS = 1 / 1.852;
const token = (name: string) => `ExponentPushToken[${name}-0123456789]`;

/** What Expo received, and what it answers. */
interface Sent {
  to: string;
  title: string;
  body: string;
  channelId?: string;
  data: Record<string, unknown>;
}
const sent: Sent[] = [];
const askedReceipts: string[][] = [];
/** Tokens Expo says are no longer registered when sending. */
const goneOnSend = new Set<string>();
/** The receipts Expo has ready, by ticket. */
const receipts: Record<string, unknown> = {};
let tickets = 0;
let expo: http.Server;

beforeAll(async () => {
  h = await createHarness();
  ana = await h.signUp("Ana Push");
  expo = http.createServer((request, response) => {
    let body = "";
    request.on("data", (chunk: Buffer) => (body += chunk.toString("utf8")));
    request.on("end", () => {
      const json = JSON.parse(body || "{}") as Record<string, any>;
      const reply = (answer: unknown) => {
        response.setHeader("content-type", "application/json");
        response.end(JSON.stringify(answer));
      };
      if (request.url === "/--/api/v2/push/send") {
        sent.push(json as Sent);
        if (goneOnSend.has(json.to)) {
          return reply({ data: { status: "error", message: `"${json.to}" is not a registered push notification recipient`, details: { error: "DeviceNotRegistered" } } });
        }
        return reply({ data: { status: "ok", id: `ticket-${++tickets}` } });
      }
      if (request.url === "/--/api/v2/push/getReceipts") {
        const ids = json.ids as string[];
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
  sent.length = 0;
  askedReceipts.length = 0;
  goneOnSend.clear();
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
    const ticket = await h.db.core.query<{ token: string }>(`SELECT token FROM gps.push_tickets WHERE id = 'ticket-${tickets}'`);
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
    const ticket = (await h.db.core.query<{ id: string }>(`SELECT id FROM gps.push_tickets WHERE token = $1`, [token("dani-buena")])).rows[0]?.id as string;
    expect(ticket).toBeTruthy();
    // Before its time, the receipt is not asked for.
    expect(await checkReceipts({ db: h.db, config: h.config })).toBe(0);
    expect(askedReceipts).toEqual([]);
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
