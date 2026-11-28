// Writes the HTML of each page of the site (ADR-0031). The browser build's
// dist/index.html is the template; the Node build (dist-ssr) fills in its
// <head> and its content. The pages show nothing that reacts, so they go
// without the JavaScript that draws them in development: just HTML and CSS.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

const root = join(import.meta.dirname, "..");
const dist = join(root, "dist");
const ssr = join(root, "dist-ssr");

const server = (await import(pathToFileURL(join(ssr, "server.js")).href)) as typeof import("../src/server");
const built = readFileSync(join(dist, "index.html"), "utf8");
const scripts = /<script type="module"[^>]*><\/script>\s*|<link rel="modulepreload"[^>]*>\s*/g;
if ((built.match(scripts) ?? []).length === 0) throw new Error("dist/index.html has no script to take out: see apps/site/index.html");
const template = built.replace(scripts, "");
for (const mark of ['<html lang="es">', "<title>OpenGPS</title>", "<!--head-->", "<!--app-->"]) {
  if (!template.includes(mark)) throw new Error(`dist/index.html no longer has ${mark}: see apps/site/index.html`);
}

/** The repo's stars, for the header. Without them it shows just GitHub's icon: the build goes on. */
async function readStars(): Promise<number | null> {
  try {
    const token = process.env.GITHUB_TOKEN;
    const response = await fetch(server.GITHUB_API, {
      headers: { accept: "application/vnd.github+json", "user-agent": "opengps-site", ...(token ? { authorization: `Bearer ${token}` } : {}) },
      signal: AbortSignal.timeout(5000),
    });
    const repo = response.ok ? ((await response.json()) as { stargazers_count?: unknown }) : null;
    return typeof repo?.stargazers_count === "number" ? repo.stargazers_count : null;
  } catch {
    return null;
  }
}
const stars = await readStars();
console.log(`GitHub stars: ${stars ?? "unknown, the header shows just the icon"}`);

/**
 * The apps' links in the stores, from app.opengps.dev's console (ADR-0033). If the platform does
 * not answer, or does not send them yet, the official ones (ADR-0034). One that is not of its store
 * leaves that button saying the app is coming soon.
 */
async function readApps(): Promise<{ appStore: string | null; googlePlay: string | null }> {
  const of = (value: unknown, store: string) => (typeof value === "string" && value.startsWith(`https://${store}/`) ? value : null);
  let apps: { appStore?: unknown; googlePlay?: unknown } = server.OFFICIAL_APPS;
  try {
    const response = await fetch(server.APP_CONFIG, { signal: AbortSignal.timeout(5000) });
    const config = response.ok ? ((await response.json()) as { apps?: { appStore?: unknown; googlePlay?: unknown } }) : null;
    if (config?.apps) apps = config.apps;
  } catch {
    // The official ones stay.
  }
  return { appStore: of(apps.appStore, "apps.apple.com"), googlePlay: of(apps.googlePlay, "play.google.com") };
}
const apps = await readApps();
console.log(`App Store: ${apps.appStore ?? "coming soon"} · Google Play: ${apps.googlePlay ?? "coming soon"}`);

for (const path of server.PATHS) {
  const page = server.render(path, { stars, apps });
  // With functions, so that a "$" in the page is not read as a replacement pattern.
  const html = template
    .replace('<html lang="es">', () => `<html lang="${page.language}">`)
    .replace("<title>OpenGPS</title>", () => "")
    .replace("<!--head-->", () => page.head)
    .replace("<!--app-->", () => page.html);
  const file = path.endsWith(".html") ? join(dist, path) : join(dist, path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  console.log(`${path} → ${file.slice(root.length + 1)}`);
}

rmSync(ssr, { recursive: true, force: true });
const assets = join(dist, "assets");
for (const file of readdirSync(assets).filter((f) => f.endsWith(".js"))) rmSync(join(assets, file));
