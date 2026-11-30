import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The real site is https://hiroo-robotics.com (Cloudflare builds this repo and
// serves it from the domain root), so the default base is "/".
// The GitHub Pages mirror lives under /hiroo-robotics-v2/ and is built with
// `npm run build:ghpages` (see .github/workflows/deploy.yml).
// main.tsx passes the same base to the router via import.meta.env.BASE_URL.
export default defineConfig(({ mode }) => ({
    plugins: [react()],
    base: mode === "ghpages" ? "/hiroo-robotics-v2/" : "/",
}));
