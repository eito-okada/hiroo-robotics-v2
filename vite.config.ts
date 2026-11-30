import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The site is served from https://eito-okada.github.io/hiroo-robotics-v2/
// so every asset URL and route needs this prefix. Keep it in sync with the
// router basename (main.tsx reads it from import.meta.env.BASE_URL).
export default defineConfig({
    plugins: [react()],
    base: "/hiroo-robotics-v2/",
});
