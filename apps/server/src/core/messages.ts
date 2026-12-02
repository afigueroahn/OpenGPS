// Messages of an account: someone with the permission writes a title and a
// text and sends them now, as they are, through one or more channels, to
// everyone in the account, some roles or some people. Nothing keeps the
// message itself: each delivery stays in the outbox with its own source, and
// the activity log says who sent what.
import { randomUUID } from "node:crypto";
import { type Delivery, type Language, type MessageOptions, type NotifyChannel, type messageSchema } from "@opengps/shared";
import type { z } from "zod";
import type { Config } from "../config";
import { badRequest } from "../errors";
import { type Say, render, say, tr } from "../i18n";
import { audit } from "./audit";
import { type Message, channelProblem } from "./channels";
import { type NotifyDeps, capProblem, checkPeople, notificationOptions, targetsOf } from "./notifications";
import { type OutboxItem, listDeliveries } from "./outbox";
import type { Actor } from "./vehicles";

type Input = z.output<typeof messageSchema>;

/** What the messages screen needs, with its names in `language`. */
export async function messageOptions(deps: Pick<NotifyDeps, "db" | "config">, actor: Actor, language: Language): Promise<MessageOptions> {
  const { channels, people, roles } = await notificationOptions(deps, actor, language);
  return { channels, people, roles };
}

/** The message as each channel sends it, in a language: only what the platform adds (the email's button, the custom channel's label) is translated. */
export function accountMessage(config: Pick<Config, "publicUrl">, data: Pick<Input, "title" | "body">, language: Language): Message {
  return {
    title: data.title,
    body: data.body,
    action: { label: tr(language, "mail.action.platform"), url: config.publicUrl },
    language,
    data: { type: "message", label: tr(language, "mail.message.label"), createdAt: new Date().toISOString(), event: null },
  };
}

/**
 * Sends a message now. Every channel chosen is checked first: if one is off,
 * reaches nobody or would go over its cap, nothing goes out, and the error
 * says which channel and why, in `language`. Returns how each delivery went.
 */
export async function sendMessage(deps: Pick<NotifyDeps, "db" | "config" | "outbox">, actor: Actor, data: Input, language: Language): Promise<Delivery[]> {
  const db = deps.db.core;
  await checkPeople(db, deps.config, actor.orgId, data.roles, data.userIds);
  const cannot = (channel: NotifyChannel, reason: Say) => badRequest(tr(language, "api.messages.cannot", { channel: tr(language, `shared.channel.${channel}`), reason: render(language, reason) }));
  const id = randomUUID();
  const items: OutboxItem[] = [];
  const channels = [...new Set(data.channels)];
  for (const channel of channels) {
    const problem = channelProblem(deps.config, channel);
    if (problem) throw cannot(channel, problem);
    const targets = await targetsOf(deps, actor.orgId, { channel, everyone: data.everyone, roles: [...new Set(data.roles)], user_ids: [...new Set(data.userIds)], addresses: null }, null);
    if (targets.length === 0) throw cannot(channel, say(`api.messages.noTargets.${channel}`));
    const capped = await capProblem(db, deps.config, actor.orgId, channel, targets.length);
    if (capped) throw cannot(channel, capped);
    // One message per language among those who receive it.
    const messages = new Map<Language, Message>();
    for (const t of targets) {
      const message = messages.get(t.language) ?? accountMessage(deps.config, data, t.language);
      messages.set(t.language, message);
      items.push({ orgId: actor.orgId, source: "message", sourceId: id, channel, target: t.target, label: t.label, topic: "message", message });
    }
  }
  await deps.outbox.enqueue(items);
  await audit(db, actor, "message.send", "account", actor.orgId, { title: data.title, channels, targets: items.length });
  await deps.outbox.deliverDue();
  return listDeliveries(db, { orgId: actor.orgId, sourceId: id, limit: 200 });
}
