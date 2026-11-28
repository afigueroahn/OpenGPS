// What the build runs in Node: the HTML of each page and its <head>, which
// scripts/prerender.ts writes into the browser build's index.html.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./App";
import { GITHUB_API, type Head, PATHS, headOf } from "./routes";

export { GITHUB_API, PATHS };

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function headHtml(head: Head): string {
  return [
    `<title>${escape(head.title)}</title>`,
    `<meta name="description" content="${escape(head.description)}" />`,
    ...(head.canonical ? [`<link rel="canonical" href="${escape(head.canonical)}" />`] : []),
    ...head.alternates.map((a) => `<link rel="alternate" hreflang="${a.language}" href="${escape(a.href)}" />`),
    ...(head.script ? [`<script>${head.script}</script>`] : []),
  ].join("\n    ");
}

export function render(path: string, stars: number | null): { language: string; head: string; html: string } {
  const head = headOf(path);
  const html = renderToString(
    <StrictMode>
      <App path={path} stars={stars} />
    </StrictMode>,
  );
  return { language: head.language, head: headHtml(head), html };
}
