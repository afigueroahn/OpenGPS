// Push notifications (ADR-0036): the phones that receive them and what Expo
// says about each message. A phone registers with the session it signed in
// with, so it stops receiving when that session ends. Handing each message to
// Expo is the push channel's job (channels.ts); this keeps what comes after.
import type { PushDeviceInput, PushPlatform } from "@opengps/shared";
import type { Config } from "../config";
import { EXPO_RESPONSE_BYTES } from "./channels";
import type { Db, Queryable } from "../db";
import { OutboundError, post } from "./outbound";
import type { Outbox } from "./outbox";

/** A receipt is ready some minutes after the message: it is asked for after this long. */
const RECEIPT_AFTER_MS = 15 * 60_000;
/** Expo keeps receipts for a day: a ticket older than that is dropped unread. */
const TICKET_KEEP_MS = 24 * 3_600_000;
/** The most ids Expo answers in one request. */
const RECEIPTS_PER_REQUEST = 1000;
const EXPO = { allowInternal: true, timeoutMs: 15_000, responseBytes: EXPO_RESPONSE_BYTES };

/** Registers the phone of a session. A token that belonged to another person or session becomes this one's. */
export async function registerDevice(db: Queryable, who: { userId: string; sessionId: string }, input: PushDeviceInput): Promise<void> {
  await db.query(
    `INSERT INTO gps.push_devices (token, user_id, session_id, platform) VALUES ($1, $2, $3, $4)
     ON CONFLICT (token) DO UPDATE SET user_id = EXCLUDED.user_id, session_id = EXCLUDED.session_id, platform = EXCLUDED.platform, updated_at = now()`,
    [input.token, who.userId, who.sessionId, input.platform],
  );
}

/** Takes away the phone of a session: the app does it before signing out, or when the person turns notifications off. */
export async function removeSessionDevices(db: Queryable, sessionId: string): Promise<void> {
  await db.query(`DELETE FROM gps.push_devices WHERE session_id = $1`, [sessionId]);
}

/** The phones of these people that can receive now: their session has not expired. */
export async function devicesOf(db: Queryable, userIds: string[]): Promise<{ userId: string; token: string; platform: PushPlatform }[]> {
  if (userIds.length === 0) return [];
  const r = await db.query<{ user_id: string; token: string; platform: PushPlatform }>(
    `SELECT d.user_id, d.token, d.platform
       FROM gps.push_devices d JOIN auth.session s ON s.id = d.session_id
      WHERE d.user_id = ANY($1::text[]) AND s."expiresAt" > now()
      ORDER BY d.created_at, d.token`,
    [userIds],
  );
  return r.rows.map((row) => ({ userId: row.user_id, token: row.token, platform: row.platform }));
}

/** What Expo answered about a message, as the outbox passes it on: its ticket, or that the phone is gone. */
export function watchPushAnswers(db: Db, outbox: Outbox): void {
  outbox.onSent(async ({ channel, target, receipt, gone }) => {
    if (channel !== "push") return;
    if (gone) await db.core.query(`DELETE FROM gps.push_devices WHERE token = $1`, [target]);
    else if (receipt) await db.core.query(`INSERT INTO gps.push_tickets (id, token) VALUES ($1, $2) ON CONFLICT (id) DO NOTHING`, [receipt, target]);
  });
}

interface Receipt {
  status?: string;
  details?: { error?: string };
}

/**
 * Reads the receipts that are ready: one saying the phone is gone
 * (`DeviceNotRegistered`) takes its token away. A receipt not ready yet is
 * asked for again on the next pass. Returns how many phones it took away.
 */
export async function checkReceipts(deps: { db: Db; config: Pick<Config, "providers"> }, now = Date.now()): Promise<number> {
  const db = deps.db.core;
  await db.query(`DELETE FROM gps.push_tickets WHERE created_at < $1`, [new Date(now - TICKET_KEEP_MS)]);
  const due = await db.query<{ id: string; token: string }>(`SELECT id, token FROM gps.push_tickets WHERE created_at <= $1 ORDER BY created_at LIMIT $2`, [
    new Date(now - RECEIPT_AFTER_MS),
    RECEIPTS_PER_REQUEST,
  ]);
  if (due.rows.length === 0) return 0;
  let receipts: Record<string, Receipt>;
  try {
    const response = await post(
      `${deps.config.providers.expo}/--/api/v2/push/getReceipts`,
      JSON.stringify({ ids: due.rows.map((row) => row.id) }),
      { "Content-Type": "application/json", Accept: "application/json" },
      EXPO,
    );
    if (response.code < 200 || response.code >= 300) return 0;
    receipts = ((JSON.parse(response.body) as { data?: Record<string, Receipt> }).data ?? {}) as Record<string, Receipt>;
  } catch (err) {
    // Expo did not answer, or answered something else: the tickets wait for the next pass.
    if (err instanceof OutboundError || err instanceof SyntaxError) return 0;
    throw err;
  }
  let gone = 0;
  for (const row of due.rows) {
    const receipt = receipts[row.id];
    if (!receipt) continue;
    if (receipt.status === "error" && receipt.details?.error === "DeviceNotRegistered") {
      const removed = await db.query(`DELETE FROM gps.push_devices WHERE token = $1`, [row.token]);
      gone += removed.rowCount ?? 0;
    }
    await db.query(`DELETE FROM gps.push_tickets WHERE id = $1`, [row.id]);
  }
  return gone;
}
