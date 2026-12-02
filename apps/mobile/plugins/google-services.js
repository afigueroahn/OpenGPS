// Firebase's file for the Android app (ADR-0036): without it Android gives no push token. It carries a Google key
// that the CI's secret scan flags, so it stays out of the repository, like the upload key (ADR-0030). Its path comes
// from OPENGPS_GOOGLE_SERVICES_FILE, in the environment or in ~/.gradle/gradle.properties; without it the app builds
// as before, without push on Android.
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const KEY = "OPENGPS_GOOGLE_SERVICES_FILE";

/** The value of the key in Gradle's own properties, where the upload key's path already is. */
function fromGradle() {
  const home = process.env.GRADLE_USER_HOME || path.join(os.homedir(), ".gradle");
  let text;
  try {
    text = fs.readFileSync(path.join(home, "gradle.properties"), "utf8");
  } catch {
    return null;
  }
  const line = text.split(/\r?\n/).find((l) => l.trim().startsWith(`${KEY}=`));
  return line ? line.slice(line.indexOf("=") + 1).trim() : null;
}

module.exports = function googleServices(config) {
  const file = process.env[KEY] || fromGradle();
  if (!file) return config;
  const resolved = path.resolve(file.replace(/^~(?=$|\/)/, os.homedir()));
  // A path that is set but wrong must not give an app without push that nobody notices.
  if (!fs.existsSync(resolved)) throw new Error(`google-services: ${KEY} points to ${resolved}, which does not exist`);
  // Expo copies it into the Android project and adds Google's Gradle plugin.
  return { ...config, android: { ...config.android, googleServicesFile: resolved } };
};
