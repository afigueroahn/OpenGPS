// Push notifications on this phone (ADR-0036): Android's channel, asking once after signing in, registering the
// phone with the platform of the session, taking it away when the session ends, and opening what a tapped
// notification is about. What decides is in pushFlow.ts.
import { PUSH_ANDROID_CHANNEL } from "@opengps/shared";
import Constants from "expo-constants";
import * as Notifications from "expo-notifications";
import { useRouter } from "expo-router";
import { useEffect, useSyncExternalStore } from "react";
import { AppState, Platform } from "react-native";
import { registerPush, removePush } from "./api";
import i18n from "./i18n";
import { type PushPermission, type PushPhone, type PushTarget, type RegisterResult, pushTarget, readLeft, registerPhone, retryLeft, shouldAsk, unreachable, withLeft } from "./pushFlow";
import { isSheetOpen, select } from "./selection";
import { getSaved, save, useSaved } from "./storage";

// With the app open, a notification shows as it does with the app closed.
Notifications.setNotificationHandler({
  handleNotification: () => Promise.resolve({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: false }),
});

/** The app's project in Expo, which the push tokens belong to (app.json, `extra.eas.projectId`). */
const PROJECT_ID = (Constants.expoConfig?.extra as { eas?: { projectId?: string } } | undefined)?.eas?.projectId;
/** Without network, registering is tried again after this long while the app is open, and whenever it comes back. */
const RETRY_MS = 60_000;
/** How long after entering the app it waits to ask, so the map shows first. */
const ASK_AFTER_MS = 1500;

/** Android shows a notification only in a channel, whose name the person sees in the phone's settings. */
async function ensureChannel(): Promise<void> {
  if (Platform.OS !== "android") return;
  await Notifications.setNotificationChannelAsync(PUSH_ANDROID_CHANNEL, { name: i18n.t("push.channel"), importance: Notifications.AndroidImportance.HIGH });
}

// ─── What the screens show ───────────────────────────────────────────────────

export interface PushStatus {
  permission: PushPermission;
  /** Whether the system would still ask; if not, only the phone's settings turn notifications on. */
  canAskAgain: boolean;
}

interface PushState {
  /** null until the system is read. */
  status: PushStatus | null;
  /** How registering went with this session; null before trying. */
  result: RegisterResult | null;
}

let state: PushState = { status: null, result: null };
const listeners = new Set<() => void>();
function setState(patch: Partial<PushState>): void {
  state = { ...state, ...patch };
  for (const listener of listeners) listener();
}
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const usePushState = (): PushState => useSyncExternalStore(subscribe, () => state);

/** Reads again what the system says, as after the person comes back from the phone's settings. */
export async function refreshStatus(): Promise<PushStatus> {
  const p = await Notifications.getPermissionsAsync();
  const status: PushStatus = { permission: p.granted ? "granted" : p.status === "undetermined" ? "undetermined" : "denied", canAskAgain: p.canAskAgain };
  setState({ status });
  return status;
}

// ─── Registering the phone ───────────────────────────────────────────────────

/** The token the system gave last: a different one means registering the phone again. */
let deviceToken: string | null = null;

const phone: PushPhone = {
  platform: Platform.OS === "ios" ? "ios" : "android",
  permission: async () => (await refreshStatus()).permission,
  token: async () => {
    if (!PROJECT_ID) throw new Error("The app has no Expo project");
    await ensureChannel();
    const device = await Notifications.getDevicePushTokenAsync();
    deviceToken = String(device.data);
    return (await Notifications.getExpoPushTokenAsync({ projectId: PROJECT_ID, devicePushToken: device })).data;
  },
  register: (token, platform) => registerPush({ token, platform }).then(() => undefined),
};

/** The session the platform already answered for, yes or no: it is not asked again until another one. */
let settledWith: string | null = null;
let retry: ReturnType<typeof setTimeout> | null = null;
let running: Promise<RegisterResult> | null = null;

function stopRetry(): void {
  if (retry) clearTimeout(retry);
  retry = null;
}

/** Registers this phone with the platform of the session. Without network it tries again a minute later, and when the app comes back. */
export function syncPhone(): Promise<RegisterResult> {
  running ??= (async () => {
    stopRetry();
    const cookie = getSaved().cookie;
    if (!cookie) return "not-allowed" as const;
    const result = await registerPhone(phone);
    // The session ended meanwhile: what happened belongs to it.
    if (getSaved().cookie !== cookie) return result;
    settledWith = result === "registered" || result === "refused" ? cookie : null;
    if (result === "retry") retry = setTimeout(() => void syncPhone(), RETRY_MS);
    setState({ result });
    return result;
  })().finally(() => {
    running = null;
  });
  return running;
}

/** Asks the system to allow notifications and, if the person says yes, registers this phone. */
export async function askForPush(): Promise<PushStatus> {
  save({ pushAsked: true });
  // Android asks only once the app has a channel.
  await ensureChannel().catch(() => undefined);
  await Notifications.requestPermissionsAsync();
  const status = await refreshStatus();
  if (status.permission === "granted") await syncPhone();
  return status;
}

// ─── Taking it away ──────────────────────────────────────────────────────────

/**
 * Takes this phone away from the session that ends, before it ends. If the platform cannot be reached, the app keeps
 * that session's cookie and does it when the platform answers.
 */
export async function removeThisPhone(): Promise<void> {
  stopRetry();
  settledWith = null;
  setState({ result: null });
  const { server, cookie } = getSaved();
  if (!server || !cookie) return;
  try {
    await removePush();
  } catch (err) {
    if (unreachable(err)) save({ pushLeft: withLeft(getSaved().pushLeft, { server, cookie }) });
  }
}

let leaving = false;

/** Phones of sessions left without network: taken away once their platform answers. */
async function retryLeftSessions(): Promise<void> {
  const text = getSaved().pushLeft;
  if (!text || leaving) return;
  leaving = true;
  try {
    let next = await retryLeft(text, (session) => removePush(session).then(() => undefined));
    // A session left meanwhile also waits.
    const tried = readLeft(text);
    for (const session of readLeft(getSaved().pushLeft)) {
      if (!tried.some((s) => s.server === session.server && s.cookie === session.cookie)) next = withLeft(next, session);
    }
    save({ pushLeft: next });
  } finally {
    leaving = false;
  }
}

void retryLeftSessions();
AppState.addEventListener("change", (status) => {
  if (status === "active") void retryLeftSessions();
});

// ─── Inside the app ──────────────────────────────────────────────────────────

/** Ids of the notifications already opened, so coming back to the app does not open one again. */
const opened = new Set<string>();

function open(router: ReturnType<typeof useRouter>, target: PushTarget): void {
  if (target === null) return;
  if (target === "alerts") {
    router.navigate("/alerts");
    return;
  }
  // As a live alert does (AlertBanner): the vehicle on the map, with its sheet.
  select(target.vehicleId);
  router.navigate("/");
  if (!isSheetOpen()) router.push("/vehicle");
}

/**
 * Inside the app, with a session it can use (`ready`): registers this phone, asks once to turn notifications on,
 * registers it again when its token changes or the person turns them on in the settings, and opens what a tapped
 * notification is about.
 */
export function usePush(ready: boolean): void {
  const router = useRouter();
  const cookie = useSaved((s) => s.cookie);
  const response = Notifications.useLastNotificationResponse();

  useEffect(() => {
    if (!ready) return;
    let alive = true;
    let timer: ReturnType<typeof setTimeout> | null = null;
    void (async () => {
      await ensureChannel().catch(() => undefined);
      const status = await refreshStatus().catch(() => null);
      if (!alive || !status) return;
      if (status.permission === "granted") void syncPhone();
      else if (shouldAsk(status, getSaved().pushAsked)) {
        timer = setTimeout(() => {
          save({ pushAsked: true });
          router.push("/notifications");
        }, ASK_AFTER_MS);
      }
    })();
    return () => {
      alive = false;
      if (timer) clearTimeout(timer);
    };
  }, [ready, cookie, router]);

  useEffect(() => {
    if (!ready) return;
    const tokens = Notifications.addPushTokenListener((token) => {
      if (String(token.data) !== deviceToken) void syncPhone();
    });
    const appState = AppState.addEventListener("change", (status) => {
      if (status !== "active") return;
      void refreshStatus()
        .then((s) => {
          if (s.permission === "granted" && settledWith !== getSaved().cookie) void syncPhone();
        })
        .catch(() => undefined);
    });
    return () => {
      tokens.remove();
      appState.remove();
      stopRetry();
    };
  }, [ready]);

  useEffect(() => {
    if (!ready || !response || response.actionIdentifier !== Notifications.DEFAULT_ACTION_IDENTIFIER) return;
    const id = response.notification.request.identifier;
    if (opened.has(id)) return;
    opened.add(id);
    Notifications.clearLastNotificationResponse();
    open(router, pushTarget(response.notification.request.content.data));
  }, [ready, response, router]);
}
