import type { PushPlatform } from "@opengps/shared";
import { describe, expect, it } from "vitest";
import { LEFT_KEPT, type PushPermission, type PushPhone, pushTarget, readLeft, registerPhone, retryLeft, shouldAsk, withLeft } from "./pushFlow";

const offline = Object.assign(new Error("network"), { status: 0 });
const notFound = Object.assign(new Error("not found"), { status: 404 });

/** A phone that writes down what reached the platform. */
function phone(opts: { permission?: PushPermission; token?: () => Promise<string>; register?: () => Promise<void> } = {}) {
  const sent: { token: string; platform: PushPlatform }[] = [];
  let tokenAsked = false;
  const p: PushPhone = {
    platform: "android",
    permission: async () => opts.permission ?? "granted",
    token: async () => {
      tokenAsked = true;
      return opts.token ? opts.token() : "ExponentPushToken[abcdefghij]";
    },
    register: async (token, platform) => {
      if (opts.register) await opts.register();
      sent.push({ token, platform });
    },
  };
  return { p, sent, tokenAsked: () => tokenAsked };
}

describe("registering the phone", () => {
  it("sends the platform the phone's token and platform when the person allowed notifications", async () => {
    const { p, sent } = phone();
    expect(await registerPhone(p)).toBe("registered");
    expect(sent).toEqual([{ token: "ExponentPushToken[abcdefghij]", platform: "android" }]);
  });

  it("does nothing when the person said no, and the app goes on", async () => {
    const { p, sent, tokenAsked } = phone({ permission: "denied" });
    expect(await registerPhone(p)).toBe("not-allowed");
    expect(tokenAsked()).toBe(false);
    expect(sent).toEqual([]);
  });

  it("does nothing before the person is asked", async () => {
    const { p, sent } = phone({ permission: "undetermined" });
    expect(await registerPhone(p)).toBe("not-allowed");
    expect(sent).toEqual([]);
  });

  it("tries again later when the platform cannot be reached", async () => {
    const { p } = phone({ register: () => Promise.reject(offline) });
    expect(await registerPhone(p)).toBe("retry");
  });

  it("tries again later when the phone gets no token, as without network", async () => {
    const { p, sent } = phone({ token: () => Promise.reject(new Error("no network")) });
    expect(await registerPhone(p)).toBe("retry");
    expect(sent).toEqual([]);
  });

  it("does not insist when the platform says no, as one that does not know push yet", async () => {
    const { p } = phone({ register: () => Promise.reject(notFound) });
    expect(await registerPhone(p)).toBe("refused");
  });
});

describe("asking for permission", () => {
  it("asks once, while the system would still ask", () => {
    expect(shouldAsk({ permission: "undetermined", canAskAgain: true }, false)).toBe(true);
    expect(shouldAsk({ permission: "undetermined", canAskAgain: true }, true)).toBe(false);
    expect(shouldAsk({ permission: "granted", canAskAgain: true }, false)).toBe(false);
  });

  it("asks on Android, which says denied before anyone asks", () => {
    expect(shouldAsk({ permission: "denied", canAskAgain: true }, false)).toBe(true);
  });

  it("does not ask when the person said no for good, as on iPhone", () => {
    expect(shouldAsk({ permission: "denied", canAskAgain: false }, false)).toBe(false);
  });
});

describe("opening a notification", () => {
  it("opens the vehicle it is about", () => {
    expect(pushTarget({ type: "speeding", eventId: 42, vehicleId: "v1" })).toEqual({ vehicleId: "v1" });
  });

  it("opens the alerts when it has no vehicle, as a test", () => {
    expect(pushTarget({ type: "test" })).toBe("alerts");
    expect(pushTarget({ eventId: 7 })).toBe("alerts");
  });

  it("opens nothing for a notification that is not the platform's", () => {
    expect(pushTarget(null)).toBeNull();
    expect(pushTarget({})).toBeNull();
    expect(pushTarget("speeding")).toBeNull();
    expect(pushTarget({ vehicleId: "" })).toBeNull();
  });
});

describe("a session left without network", () => {
  const a = { server: "https://a.example", cookie: "s=1" };
  const b = { server: "https://b.example", cookie: "s=2" };

  it("waits once, and keeps only the latest", () => {
    let text = withLeft("", a);
    text = withLeft(text, a);
    expect(readLeft(text)).toEqual([a]);
    for (let i = 0; i < LEFT_KEPT + 2; i++) text = withLeft(text, { server: "https://c.example", cookie: `s=${i}` });
    expect(readLeft(text)).toHaveLength(LEFT_KEPT);
    expect(readLeft(text).at(-1)?.cookie).toBe(`s=${LEFT_KEPT + 1}`);
  });

  it("takes the phone away when the platform answers, and keeps waiting while it cannot be reached", async () => {
    const removed: string[] = [];
    const text = await retryLeft(withLeft(withLeft("", a), b), async (s) => {
      if (s.server === b.server) throw offline;
      removed.push(s.server);
    });
    expect(removed).toEqual([a.server]);
    expect(readLeft(text)).toEqual([b]);
  });

  it("stops waiting for a session that already ended", async () => {
    const ended = Object.assign(new Error("unauthorized"), { status: 401 });
    expect(await retryLeft(withLeft("", a), () => Promise.reject(ended))).toBe("");
  });

  it("ignores what it cannot read", () => {
    expect(readLeft("not json")).toEqual([]);
    expect(readLeft(JSON.stringify([{ server: "x" }, a]))).toEqual([a]);
  });
});
