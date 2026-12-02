// Push notifications on this phone (ADR-0036): what they are for, and turning them on. It opens by itself once,
// after signing in, and from "Account" whenever the person wants.
import { useRouter } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Linking, StyleSheet, Text } from "react-native";
import { ModalScreen } from "../../components/ModalScreen";
import { Button, Notice } from "../../components/ui";
import { askForPush, usePushState } from "../../lib/push";
import { FONT, useTheme } from "../../lib/theme";

export default function NotificationsScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const router = useRouter();
  const { status, result } = usePushState();
  const [busy, setBusy] = useState(false);

  const turnOn = async () => {
    setBusy(true);
    try {
      await askForPush();
    } finally {
      setBusy(false);
    }
  };
  const openSettings = () => void Linking.openSettings();
  const on = status?.permission === "granted";
  // The system no longer asks: only the phone's settings turn them on.
  const blocked = status?.permission === "denied" && !status.canAskAgain;

  return (
    <ModalScreen title={t("push.title")} testID="notifications">
      <Text style={[styles.body, { color: theme.ink }]}>{t("push.lead")}</Text>
      <Text style={[styles.body, { color: theme.muted }]}>{t("push.which")}</Text>
      {status === null ? null : on ? (
        <>
          {result === "refused" ? <Notice text={t("push.unsupported")} testID="push-unsupported" /> : <Notice tone="note" text={t("push.isOn")} testID="push-on" />}
          <Button kind="secondary" label={t("push.settings")} onPress={openSettings} testID="push-settings" />
        </>
      ) : blocked ? (
        <>
          <Notice tone="note" text={t("push.blocked")} testID="push-blocked" />
          <Button label={t("push.settings")} onPress={openSettings} testID="push-settings" />
          <Button kind="secondary" label={t("push.later")} onPress={() => router.back()} testID="push-later" />
        </>
      ) : (
        <>
          <Button label={t("push.enable")} busy={busy} onPress={() => void turnOn()} testID="push-enable" />
          <Button kind="secondary" label={t("push.later")} onPress={() => router.back()} testID="push-later" />
        </>
      )}
    </ModalScreen>
  );
}

const styles = StyleSheet.create({
  body: { fontFamily: FONT.regular, fontSize: 16, lineHeight: 22 },
});
