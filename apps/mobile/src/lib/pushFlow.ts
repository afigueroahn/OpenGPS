// Push notifications (ADR-0036), the part that decides without touching the phone: whether this phone is
// registered, what happens when the platform cannot be reached, and what a tapped notification opens. push.ts
// gives it the phone and the platform.
import type { PushPlatform } from "@opengps/shared";

/** What the system says about notifications for the app; "undetermined" until the person is asked. */
export type PushPermission = "granted" | "denied" | "undetermined";

export interface PushPhone {
  platform: PushPlatform;
  /** What the system says now, without asking. */
  permission(): Promise<PushPermission>;
  /** The phone's Expo push token. It throws without network, or on an Android build without Firebase. */
  token(): Promise<string>;
  /** Tells the platform of the session. It throws as `api` does: status 0 when the platform could not be reached. */
  register(token: string, platform: PushPlatform): Promise<void>;
}

/**
 * How registering went:
 * - "registered": the platform sends this phone the person's notifications;
 * - "not-allowed": the person has not allowed notifications, and nothing is registered;
 * - "retry": no token or no answer, as happens without network; it is tried again later;
 * - "refused": the platform answered no, like one too old to know push; it is not tried again.
 */
export type RegisterResult = "registered" | "not-allowed" | "retry" | "refused";

/** Whether an error of `api` means the platform could not be reached. */
export const unreachable = (err: unknown): boolean => typeof err === "object" && err !== null && (err as { status?: unknown }).status === 0;

export async function registerPhone(phone: PushPhone): Promise<RegisterResult> {
  if ((await phone.permission()) !== "granted") return "not-allowed";
  let token: string;
  try {
    token = await phone.token();
  } catch {
    return "retry";
  }
  try {
    await phone.register(token, phone.platform);
    return "registered";
  } catch (err) {
    return unreachable(err) ? "retry" : "refused";
  }
}

/**
 * The app asks once, after signing in, while the system would still show its question. Android 13 and later says
 * "denied" before anyone asks (expo-notifications reports notifications that are off as denied), so whether the app
 * already asked is what the app remembers.
 */
export const shouldAsk = (status: { permission: PushPermission; canAskAgain: boolean }, asked: boolean): boolean =>
  status.permission !== "granted" && status.canAskAgain && !asked;

/** What a tapped notification opens: its vehicle, or the alerts when it has none (a test). */
export type PushTarget = { vehicleId: string } | "alerts" | null;

/** The notification's data is what the platform put in it (channels.ts, pushData): `type`, `eventId`, `vehicleId`. */
export function pushTarget(data: unknown): PushTarget {
  if (typeof data !== "object" || data === null) return null;
  const d = data as Record<string, unknown>;
  if (typeof d.vehicleId === "string" && d.vehicleId !== "") return { vehicleId: d.vehicleId };
  if (typeof d.type === "string" || typeof d.eventId === "number") return "alerts";
  return null;
}

// ─── Sessions left without network ──────────────────────────────────────────

/** A session the person left while the platform could not be reached: its phone is taken away when it answers. */
export interface LeftSession {
  server: string;
  cookie: string;
}

/** At most this many are kept; the oldest gives way. */
export const LEFT_KEPT = 5;

export function readLeft(text: string): LeftSession[] {
  if (!text) return [];
  try {
    const list: unknown = JSON.parse(text);
    if (!Array.isArray(list)) return [];
    return list.filter((s): s is LeftSession => typeof s?.server === "string" && typeof s?.cookie === "string" && s.cookie !== "");
  } catch {
    return [];
  }
}

const writeLeft = (list: LeftSession[]): string => (list.length === 0 ? "" : JSON.stringify(list));

/** Adds a session to those waiting, without repeating it. */
export function withLeft(text: string, session: LeftSession): string {
  const list = readLeft(text).filter((s) => s.server !== session.server || s.cookie !== session.cookie);
  return writeLeft([...list, session].slice(-LEFT_KEPT));
}

/**
 * Tries again to take the phone away from each session waiting. Those the platform answered for, yes or no, are done:
 * a session that already ended took its phone with it. Only those still unreachable keep waiting.
 */
export async function retryLeft(text: string, remove: (session: LeftSession) => Promise<void>): Promise<string> {
  const waiting: LeftSession[] = [];
  for (const session of readLeft(text)) {
    try {
      await remove(session);
    } catch (err) {
      if (unreachable(err)) waiting.push(session);
    }
  }
  return writeLeft(waiting);
}
