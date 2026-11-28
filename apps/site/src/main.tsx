// Only for development: there the server sends each page empty, and this draws
// it. The built pages carry their HTML and no JavaScript (scripts/prerender.ts).
import "@fontsource-variable/instrument-sans";
import "./styles.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";

// GitHub Pages sends /es to /es/; the development server does not, so the address is evened out here.
const path = location.pathname.endsWith("/") ? location.pathname : `${location.pathname}/`;
createRoot(document.getElementById("root") as HTMLElement).render(
  <StrictMode>
    <App path={path} built={{ stars: null, apps: { appStore: null, googlePlay: null } }} />
  </StrictMode>,
);
