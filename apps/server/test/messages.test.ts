// Messages of an account: someone with the permission writes a title and a
// text and sends them now, as they are, through one or more channels, to
// everyone, some roles or some people of the account. Twilio, the custom
// channel and Expo are one local server here: nothing goes out to the internet.
import http from "node:http";
import type { AddressInfo } from "node:net";
import { ALL_PERMISSIONS, BUILTIN_ROLES, type Delivery, type MessageOptions } from "@opengps/shared";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { type Harness, type TestUser, createHarness } from "./harness";

let h: Harness;
let ana: TestUser; // owner of the account
let boss: TestUser; // administers the platform
let otherAccount: TestUser; // another account
let olga: TestUser; // Operator, with a phone and the app
let lino: TestUser; // Viewer, in English, with the app and no phone
let sara: TestUser; // a custom role that can only send messages

const as = (user: TestUser) => ({ cookie: user.cookie });
const admin = (method: string, url: string, body?: unknown) => h.request(method, url, body === undefined ? as(boss) : { ...as(boss), body });
const token = (name: string) => `ExponentPushToken[${name}-0123456789]`;

/** What the simulated services received. */
interface Call {
  path: string;
  json: any;
  form: URLSearchParams;
}
const calls: Call[] = [];
const to = (path: string) => calls.filter((c) => c.path.startsWith(path));
let services: http.Server;
let base = "";

beforeAll(async () => {
  h = await createHarness();
  ana = await h.signUp("Ana Mensajes");
  boss = await h.signUp("Jefa de Plataforma");
  otherAccount = await h.signUp("Otra Cuenta");
  await h.makeOwner(boss);

  services = http.createServer((request, response) => {
    let body = "";
    request.on("data", (chunk: Buffer) => (body += chunk.toString("utf8")));
    request.on("end", () => {
      const path = request.url ?? "";
      let json: any = null;
      try {
        json = JSON.parse(body);
      } catch {
        // A form, not JSON.
      }
      calls.push({ path, json, form: new URLSearchParams(body) });
      response.setHeader("content-type", "application/json");
      if (path === "/--/api/v2/push/send") {
        const phones = (json as { to: string | string[] }[]).flatMap((m) => (Array.isArray(m.to) ? m.to : [m.to]));
        return response.end(JSON.stringify({ data: phones.map((_, i) => ({ status: "ok", id: `ticket-${i}` })) }));
      }
      response.statusCode = path.startsWith("/twilio/") ? 201 : 200;
      response.end(JSON.stringify({ sid: "SM1" }));
    });
  });
  await new Promise<void>((done) => services.listen(0, "127.0.0.1", done));
  base = `http://127.0.0.1:${(services.address() as AddressInfo).port}`;
  h.config.providers.twilio = `${base}/twilio`;
  h.config.providers.expo = base;
  await saveChannels({
    sms: { enabled: true, accountSid: "AC123", token: "clave-de-twilio", from: "+15005550006", monthlyCap: null },
    // The custom channel uses each person's details: one message per person.
    webhook: { enabled: true, method: "POST", url: `${base}/erp/mensajes`, body: '{"para": "{{name}}", "tipo": "{{type}}", "etiqueta": "{{event}}", "titulo": "{{title}}", "texto": "{{body}}"}' },
  });

  const created = await h.request("POST", "/api/roles", { ...as(ana), body: { name: "Comunicación", permissions: ["messages.send"] } });
  expect(created.status).toBe(201);
  const role = created.json.roles.find((r: { name: string }) => r.name === "Comunicación");
  olga = await join("Olga Operadora", "operator");
  lino = await join("Lino Lector", "viewer");
  sara = await join("Sara Comunicación", role.id);
  await h.request("PUT", "/api/me/settings", { ...as(ana), body: { phone: "+50499001122" } });
  await h.request("PUT", "/api/me/settings", { ...as(olga), body: { phone: "+50488776655" } });
  await h.request("PUT", "/api/me/settings", { ...as(lino), body: { language: "en" } });
  for (const [user, name] of [
    [olga, "olga"],
    [lino, "lino"],
  ] as const) {
    expect((await h.request("PUT", "/api/me/push", { ...as(user), body: { token: token(name), platform: "android" } })).status).toBe(204);
  }
});
afterAll(async () => {
  await new Promise((done) => services?.close(done));
  await h?.close();
});
beforeEach(() => {
  calls.length = 0;
  h.mails.length = 0;
});

async function join(name: string, role: string): Promise<TestUser> {
  const person = await h.signUp(name);
  const invited = await h.request("POST", "/api/members/invitations", { ...as(ana), body: { email: person.email, role, groups: null, vehicles: [] } });
  expect(invited.status, JSON.stringify(invited.json)).toBe(201);
  expect((await h.request("POST", `/api/invitations/${invited.json.invitation.id}/accept`, as(person))).status).toBe(204);
  return person;
}
const channelsOf = async () => (await admin("GET", "/api/admin/settings")).json.settings.channels as Record<string, any>;
async function saveChannels(patch: Record<string, unknown>) {
  const saved = await admin("PUT", "/api/admin/settings/channels", { ...(await channelsOf()), ...patch });
  expect(saved.status, JSON.stringify(saved.json)).toBe(200);
}
const send = (user: TestUser, body: Record<string, unknown>) => h.request("POST", "/api/messages", { ...as(user), body });
async function sent(user: TestUser, body: Record<string, unknown>): Promise<Delivery[]> {
  const res = await send(user, body);
  expect(res.status, JSON.stringify(res.json)).toBe(200);
  return res.json.deliveries as Delivery[];
}
const MESSAGE = { title: "Mañana no se usa el camión 3", body: "Está en el taller hasta el jueves. Usen el 5." };
const queued = async () => (await h.db.core.query<{ n: number }>(`SELECT count(*)::int AS n FROM gps.outbox WHERE org_id = $1`, [ana.orgId])).rows[0]?.n ?? 0;

describe("who may send messages", () => {
  it("the owner and administrators can; custom roles may add it; Operator and Viewer do not have it", async () => {
    expect(ALL_PERMISSIONS).toContain("messages.send");
    expect(BUILTIN_ROLES.find((r) => r.id === "admin")?.permissions).toContain("messages.send");
    expect(BUILTIN_ROLES.find((r) => r.id === "operator")?.permissions).not.toContain("messages.send");
    expect(BUILTIN_ROLES.find((r) => r.id === "viewer")?.permissions).not.toContain("messages.send");

    for (const user of [olga, lino]) {
      expect((await h.request("GET", "/api/messages", as(user))).status).toBe(403);
      expect((await send(user, { ...MESSAGE, channels: ["email"], everyone: true })).status).toBe(403);
    }
    expect(h.mails).toHaveLength(0);

    // Whoever may send sees the channels there are and the people and roles of their account, nobody else's.
    const options = (await h.request("GET", "/api/messages", as(sara))).json.options as MessageOptions;
    expect([...options.channels].sort()).toEqual(["email", "push", "sms", "webhook"]);
    expect(options.people.map((p) => p.name).sort()).toEqual(["Ana Mensajes", "Lino Lector", "Olga Operadora", "Sara Comunicación"]);
    expect(options.roles.map((r) => r.id)).toEqual(expect.arrayContaining(["owner", "admin", "operator", "viewer"]));
    expect((await h.request("GET", "/api/messages", as(ana))).status).toBe(200);
  });

  it("asks for a title, a text, a channel and someone, each within what fits in a push notification", async () => {
    const ok = { ...MESSAGE, channels: ["email"], everyone: true };
    expect((await send(sara, { ...ok, title: " " })).json.error.message).toBe("Escribe el título del mensaje");
    expect((await send(sara, { ...ok, title: "x".repeat(121) })).json.error.message).toBe("El título admite hasta 120 caracteres");
    expect((await send(sara, { ...ok, body: "" })).json.error.message).toBe("Escribe el texto del mensaje");
    expect((await send(sara, { ...ok, body: "x".repeat(501) })).json.error.message).toBe("El texto admite hasta 500 caracteres");
    expect((await send(sara, { ...ok, channels: [] })).json.error.message).toBe("Elige al menos un canal");
    expect((await send(sara, { ...ok, everyone: false })).json.error.message).toBe("Elige a quién enviarlo");
    // Only people of the account: no addresses written by hand, no roles or people of another account.
    expect((await send(sara, { ...ok, everyone: false, roles: ["no-existe"] })).status).toBe(400);
    expect((await send(sara, { ...ok, everyone: false, userIds: [otherAccount.userId] })).json.error.message).toBe("Alguna de las personas ya no es parte de la cuenta");
    expect((await send(otherAccount, { ...ok, everyone: false, userIds: [ana.userId] })).status).toBe(400);
    expect(h.mails).toHaveLength(0);
  });
});

describe("sending a message", () => {
  it("reaches everyone, some roles or some people of the account, as it was written", async () => {
    const all = await sent(sara, { ...MESSAGE, channels: ["email"], everyone: true });
    // Everyone in the account, and nobody of another one.
    expect(h.mails.map((m) => m.to).sort()).toEqual([ana.email, lino.email, olga.email, sara.email].sort());
    expect(h.mails.every((m) => m.subject === MESSAGE.title && m.body === MESSAGE.body)).toBe(true);
    // The person in English gets it as it was written too.
    expect(h.mails.find((m) => m.to === lino.email)?.subject).toBe(MESSAGE.title);
    expect(all.map((d) => [d.source, d.channel, d.status, d.title])).toEqual(Array(4).fill(["message", "email", "ok", MESSAGE.title]));

    h.mails.length = 0;
    await sent(sara, { ...MESSAGE, channels: ["email"], roles: ["viewer", "owner"] });
    expect(h.mails.map((m) => m.to).sort()).toEqual([ana.email, lino.email].sort());

    h.mails.length = 0;
    const one = await sent(sara, { ...MESSAGE, channels: ["email"], userIds: [olga.userId] });
    expect(h.mails.map((m) => m.to)).toEqual([olga.email]);
    expect(one.map((d) => d.to)).toEqual([olga.email]);
  });

  it("goes through several channels at once, each to whoever can receive it there", async () => {
    const deliveries = await sent(sara, { ...MESSAGE, channels: ["email", "sms", "webhook", "push"], everyone: true });
    expect(h.mails).toHaveLength(4);
    // SMS: the phones in the profiles.
    expect(to("/twilio/").map((c) => c.form.get("To")).sort()).toEqual(["+50488776655", "+50499001122"]);
    expect(to("/twilio/")[0]?.form.get("Body")).toContain(MESSAGE.body);
    // The custom channel: one message per person, with what the platform adds in each one's language.
    const erp = to("/erp/mensajes").map((c) => c.json as Record<string, string>);
    expect(erp.map((m) => m.para).sort()).toEqual(["Ana Mensajes", "Lino Lector", "Olga Operadora", "Sara Comunicación"]);
    expect(erp.every((m) => m.tipo === "message" && m.titulo === MESSAGE.title && m.texto === MESSAGE.body)).toBe(true);
    expect(erp.find((m) => m.para === "Lino Lector")?.etiqueta).toBe("Message");
    expect(erp.find((m) => m.para === "Olga Operadora")?.etiqueta).toBe("Mensaje");
    // Push: the phones where they signed in to the app, together in one request, as a message.
    const push = to("/--/api/v2/push/send");
    expect(push).toHaveLength(1);
    expect(push[0]?.json).toEqual([expect.objectContaining({ to: expect.arrayContaining([token("olga"), token("lino")]), title: MESSAGE.title, body: MESSAGE.body, data: { type: "message" } })]);

    expect(deliveries).toHaveLength(4 + 2 + 4 + 2);
    expect(deliveries.every((d) => d.source === "message" && d.status === "ok")).toBe(true);
    expect(deliveries.filter((d) => d.channel === "push").map((d) => d.to).sort()).toEqual(["Lino Lector · Android", "Olga Operadora · Android"]);
    // The account's log shows them, as messages.
    const log = (await h.request("GET", "/api/notifications/deliveries", as(ana))).json.deliveries as Delivery[];
    expect(log.filter((d) => d.source === "message" && d.title === MESSAGE.title).length).toBeGreaterThanOrEqual(12);
  });

  it("if one channel cannot, nothing goes out, and the error says which channel and why", async () => {
    const before = await queued();
    const refused = async (body: Record<string, unknown>) => {
      const res = await send(sara, { ...MESSAGE, ...body });
      expect(res.status).toBe(400);
      return res.json.error.message as string;
    };

    // Nobody chosen has the app: email would go, but nothing does.
    expect(await refused({ channels: ["email", "push"], userIds: [ana.userId] })).toBe(
      "El canal Push no puede enviarlo, así que no salió nada. Ninguna de las personas elegidas tiene la app móvil con los avisos permitidos en su teléfono.",
    );
    expect(await refused({ channels: ["sms"], userIds: [lino.userId] })).toBe("El canal Twilio no puede enviarlo, así que no salió nada. Ninguna de las personas elegidas tiene un teléfono en su perfil.");

    // Over its cap: the two phones do not fit in what is left of the month.
    const sms = (await channelsOf()).sms;
    const used = (await h.db.core.query<{ n: number }>(`SELECT count(*)::int AS n FROM gps.outbox WHERE org_id = $1 AND channel = 'sms' AND status <> 'failed'`, [ana.orgId])).rows[0]?.n ?? 0;
    await saveChannels({ sms: { ...sms, monthlyCap: used + 1 } });
    expect(await refused({ channels: ["email", "sms"], everyone: true })).toBe(
      "El canal Twilio no puede enviarlo, así que no salió nada. La cuenta llegó a su tope mensual de mensajes por este canal.",
    );
    const perHour = h.config.alertEmailsPerHour;
    h.config.alertEmailsPerHour = 1;
    expect(await refused({ channels: ["email"], everyone: true })).toBe("El canal Correo no puede enviarlo, así que no salió nada. La cuenta llegó a su tope de correos por hora.");
    h.config.alertEmailsPerHour = perHour;

    // Turned off on the platform.
    await saveChannels({ sms: { ...sms, enabled: false } });
    expect(await refused({ channels: ["email", "sms"], everyone: true })).toBe("El canal Twilio no puede enviarlo, así que no salió nada. Ese canal está apagado en la plataforma.");
    await saveChannels({ sms: { ...sms, enabled: true } });

    expect(await queued()).toBe(before);
    expect(h.mails).toHaveLength(0);
    expect(calls).toHaveLength(0);
  });

  it("the activity log says who sent it, its title, its channels and to how many", async () => {
    await sent(sara, { title: "Reunión de choferes a las 8", body: "En la bodega central.", channels: ["email", "push"], roles: ["operator"] });
    const entries = (await h.request("GET", "/api/audit?limit=5", as(ana))).json.entries as { action: string; userName: string; detail: Record<string, unknown> }[];
    expect(entries.find((e) => e.action === "message.send")).toMatchObject({
      userName: "Sara Comunicación",
      detail: { title: "Reunión de choferes a las 8", channels: ["email", "push"], targets: 2 },
    });
  });
});
