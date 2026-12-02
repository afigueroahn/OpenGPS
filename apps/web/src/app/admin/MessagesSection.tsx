// Messages of the account: write a title and a text and send them now, as
// they are, through one or more channels, to everyone, some roles or some
// people. The message is not kept: what is left is how each delivery went, in
// the log of the notifications, and who sent it, in the activity.
import { type Delivery, MESSAGE_BODY_MAX, MESSAGE_TITLE_MAX, NOTIFY_CHANNELS, type NotificationOptions, type NotifyChannel } from "@opengps/shared";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import clsx from "clsx";
import { Send } from "lucide-react";
import { type FormEvent, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button, Field, Notice, Spinner } from "../../components/ui";
import { getMessageOptions, sendMessage } from "../../lib/notifications";
import { Card, inputClass, labelClass } from "../reports/kit";
import { errorText } from "../widgets";
import { ChannelCard, DeliveryLog, type Who, WhoChoice } from "./notify";

export function MessagesSection() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const options = useQuery({ queryKey: ["messages"], queryFn: getMessageOptions });
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [channels, setChannels] = useState<NotifyChannel[]>([]);
  const [who, setWho] = useState<Who>({ everyone: false, roles: [], userIds: [] });
  const [sent, setSent] = useState<{ title: string; deliveries: Delivery[] } | null>(null);
  const send = useMutation({
    mutationFn: sendMessage,
    onSuccess: (deliveries, input) => {
      setSent({ title: input.title, deliveries });
      setTitle("");
      setBody("");
      void queryClient.invalidateQueries({ queryKey: ["notifications", "deliveries"] });
    },
  });

  if (options.isLoading) {
    return (
      <div className="flex h-32 items-center justify-center text-muted">
        <Spinner />
      </div>
    );
  }
  if (options.isError || !options.data) return <Notice tone="error">{errorText(options.error)}</Notice>;
  const usable = options.data.channels;

  const lacks = (p: NotificationOptions["people"][number]) => (channels.includes("sms") && !p.hasPhone ? t("admin.notifications.editor.noPhone") : undefined);
  const toggle = (channel: NotifyChannel) => setChannels((now) => (now.includes(channel) ? now.filter((c) => c !== channel) : [...now, channel]));
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(null);
    send.mutate({ title, body, channels, ...who });
  };

  return (
    <div className="space-y-5">
      <Card title={t("admin.messages.title")} note={t("admin.messages.note")}>
        <form onSubmit={submit} className="space-y-5" noValidate>
          <Field label={t("admin.messages.heading")} value={title} onChange={(e) => setTitle(e.target.value)} maxLength={MESSAGE_TITLE_MAX} placeholder={t("admin.messages.headingPlaceholder")} />
          <div>
            <label htmlFor="message-body" className={labelClass}>
              {t("admin.messages.body")}
            </label>
            <textarea
              id="message-body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={4}
              maxLength={MESSAGE_BODY_MAX}
              placeholder={t("admin.messages.bodyPlaceholder")}
              className={clsx(inputClass, "h-auto w-full py-2")}
            />
            <p className="num mt-1 text-right text-[12px] text-muted">
              {body.length}/{MESSAGE_BODY_MAX}
            </p>
          </div>

          <fieldset>
            <legend className={labelClass}>{t("admin.messages.channels")}</legend>
            <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
              {NOTIFY_CHANNELS.map((c) => (
                <ChannelCard key={c} channel={c} ready={usable.includes(c)} pressed={channels.includes(c)} onClick={() => toggle(c)} />
              ))}
            </div>
          </fieldset>

          <fieldset className="space-y-2.5">
            <legend className={labelClass}>{t("admin.notifications.editor.who")}</legend>
            <WhoChoice options={options.data} who={who} onChange={setWho} lacks={lacks} />
            <p className="text-[13px] leading-relaxed text-muted">{t("admin.messages.whoNote")}</p>
          </fieldset>

          {send.isError && <Notice tone="error">{errorText(send.error)}</Notice>}
          <div className="flex justify-end">
            <Button type="submit" loading={send.isPending}>
              <Send size={15} aria-hidden="true" /> {t("admin.messages.send")}
            </Button>
          </div>
        </form>
      </Card>

      {sent && (
        <Card title={t("admin.messages.sent", { title: sent.title })} note={t("admin.messages.sentNote")}>
          <DeliveryLog deliveries={sent.deliveries} empty={t("admin.notify.log.empty")} />
        </Card>
      )}
    </div>
  );
}
