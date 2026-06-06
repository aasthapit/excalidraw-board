import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// On GitHub Pages a project site is served from /<repo>/, so the base path
// must match the repo name. Override with BASE_PATH for a custom domain or
// user/org pages (where base should be "/").
const base = process.env.BASE_PATH ?? "/excalidraw-board/";

export default defineConfig({
  base,
  plugins: [react()],
  define: {
    // Excalidraw checks this at runtime; define it so production builds don't
    // hit an undefined reference.
    "process.env.IS_PREACT": JSON.stringify("false"),
  },
});
