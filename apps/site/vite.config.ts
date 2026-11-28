import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// The public site (ADR-0031). In development it runs on port 5174, beside the
// web app's 5173. `pnpm build` compiles it twice, for the browser and for
// Node, and scripts/prerender.ts writes the HTML of each page.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 5174, strictPort: true },
  // The logo is the same file as the tab's icon, not a copy inside each page.
  build: { target: "es2022", assetsInlineLimit: 0 },
});
