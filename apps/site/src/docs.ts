// The documentation (ADR-0031, ADR-0035): Markdown in docs/<language>/<section>/<page>.md,
// turned into HTML with marked when building. Both languages have the same pages: the build
// stops if one is missing in a language, or if a file is not in the menu below.
import { LANGUAGES, type Language } from "@opengps/shared";
import { Marked, type Tokens } from "marked";

/** The menu: each section with its pages, in order. A page's title is its first `#`. */
export const DOC_SECTIONS = [
  { id: "getting-started", pages: ["introduction", "create-account", "first-gps"] },
  { id: "using", pages: ["live-map", "history", "share-location", "geofences", "alerts", "notifications"] },
  {
    id: "modules",
    pages: ["antitheft", "drivers", "diagnostics", "fleet", "maintenance", "fuel", "reports", "routes", "integrations"],
  },
  { id: "apps", pages: ["mobile-app"] },
  { id: "account", pages: ["users", "roles", "groups", "activity", "profile"] },
  { id: "devices", pages: ["compatible", "setup"] },
  {
    id: "install",
    pages: ["before", "server", "variables", "methods", "after", "update", "backups", "migrate", "troubleshooting"],
  },
  {
    id: "platform",
    pages: ["accounts", "settings", "sign-in", "channels", "system-notifications", "backups", "simulator"],
  },
  { id: "api", pages: ["public-api", "webhooks"] },
] as const;

export type DocSection = (typeof DOC_SECTIONS)[number]["id"];
export interface DocPage {
  section: DocSection;
  page: string;
  title: string;
  /** Its first paragraph, as plain text: for the search engines and the index. */
  description: string;
  html: string;
}

/** Where each page is in the repo, to edit it on GitHub. */
export const docSource = (language: Language, section: string, page: string) => `docs/${language}/${section}/${page}.md`;
/** Its address on the site. */
export const docPath = (language: Language, section: string, page: string) => `/${language}/docs/${section}/${page}/`;

const FILES = import.meta.glob<string>("../../../docs/*/*/*.md", { query: "?raw", import: "default", eager: true });
const sourceOf = (key: string) => key.replace(/^(\.\.\/)+/, "");

// Every page in both languages, and no file left out of the menu.
const expected = new Set(LANGUAGES.flatMap((language) => DOC_SECTIONS.flatMap((s) => s.pages.map((page) => docSource(language, s.id, page)))));
const found = new Set(Object.keys(FILES).map(sourceOf));
const missing = [...expected].filter((file) => !found.has(file));
const extra = [...found].filter((file) => !expected.has(file));
if (missing.length > 0 || extra.length > 0) {
  throw new Error(`The documentation does not match its menu (apps/site/src/docs.ts). Missing: ${missing.join(", ") || "none"}. Not in the menu: ${extra.join(", ") || "none"}.`);
}

/** "Qué es OpenGPS" → "que-es-opengps": the anchor of a heading. */
const slug = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** A paragraph's Markdown as plain text. */
const plain = (markdown: string) =>
  markdown
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();

function render(language: Language, section: DocSection, page: string): DocPage {
  const source = docSource(language, section, page);
  const markdown = FILES[`../../../${source}`] ?? "";
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth, text }: Tokens.Heading) {
        return `<h${depth} id="${slug(text)}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
      },
      // A link to another page written as its file (./other.md, ../section/page.md) works on
      // GitHub, and here leads to that page of the site.
      link({ href, tokens }: Tokens.Link) {
        const inner = this.parser.parseInline(tokens);
        const [file = "", anchor] = href.split("#");
        if (/^[a-z]+:/i.test(href) || !file.endsWith(".md")) {
          const external = /^https?:/i.test(href);
          return `<a href="${href}"${external ? ' rel="noreferrer"' : ""}>${inner}</a>`;
        }
        const target = new URL(file, `https://docs/${source}`).pathname.match(/^\/docs\/[a-z]+\/([^/]+)\/([^/]+)\.md$/);
        const path = target ? docPath(language, target[1] ?? "", target[2] ?? "") : href;
        return `<a href="${path}${anchor ? `#${anchor}` : ""}">${inner}</a>`;
      },
    },
  });
  const tokens = marked.lexer(markdown);
  const first = tokens.findIndex((t) => t.type === "heading" && t.depth === 1);
  const title = first >= 0 ? (tokens[first] as Tokens.Heading).text : page;
  if (first >= 0) tokens.splice(first, 1);
  const paragraph = tokens.find((t) => t.type === "paragraph") as Tokens.Paragraph | undefined;
  return { section, page, title, description: plain(paragraph?.text ?? ""), html: marked.parser(tokens) };
}

/** Every page, by language, in the order of the menu. */
export const DOCS: Record<Language, DocPage[]> = Object.fromEntries(
  LANGUAGES.map((language) => [language, DOC_SECTIONS.flatMap((s) => s.pages.map((page) => render(language, s.id, page)))]),
) as Record<Language, DocPage[]>;

export const docOf = (language: Language, section: string, page: string) => DOCS[language].find((d) => d.section === section && d.page === page);
