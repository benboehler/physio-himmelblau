import type { APIRoute } from "astro";
import { pages } from "../config/seo";

export const GET: APIRoute = ({ site }) => {
    const urls = Object.values(pages)
        .flatMap(({ path }) => {
            if (!path || (path === "/" && process.env.SITE_MODE === "maintenance")) return [];
            return [`  <url><loc>${new URL(path, site).href}</loc></url>`];
        })
        .join("\n");

    return new Response(
        `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
        { headers: { "Content-Type": "application/xml; charset=utf-8" } },
    );
};
