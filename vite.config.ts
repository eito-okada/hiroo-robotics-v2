import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { NEWS } from "./src/assets/newsData";
import { SITE_URL, STATIC_ROUTES } from "./src/lib/site";

// The real site is https://hiroo-robotics.com (Cloudflare builds this repo and
// serves it from the domain root), so the default base is "/".
// The GitHub Pages mirror lives under /hiroo-robotics-v2/ and is built with
// `npm run build:ghpages` (see .github/workflows/deploy.yml).
// main.tsx passes the same base to the router via import.meta.env.BASE_URL.

/** sitemap.xml + robots.txt for the real site; noindex for the mirror. */
function seo(mirror: boolean): Plugin {
    return {
        name: "hiroo-seo",
        transformIndexHtml(html) {
            // Keep the GitHub Pages copy out of search results (canonical points to the real site)
            return mirror
                ? html.replace("</head>", '    <meta name="robots" content="noindex" />\n    </head>')
                : html;
        },
        generateBundle() {
            if (mirror) return;
            const routes = [...STATIC_ROUTES, ...NEWS.map((n) => `/news/${n.id}`)];
            const urls = routes
                .map((r) => `  <url><loc>${SITE_URL}${r}</loc></url>`)
                .join("\n");
            this.emitFile({
                type: "asset",
                fileName: "sitemap.xml",
                source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
            });
            this.emitFile({
                type: "asset",
                fileName: "robots.txt",
                source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
            });
        },
    };
}

export default defineConfig(({ mode }) => {
    const mirror = mode === "ghpages";
    return {
        plugins: [react(), seo(mirror)],
        base: mirror ? "/hiroo-robotics-v2/" : "/",
    };
});
