import type { APIRoute } from "astro";

// Every page may be read by a search engine. The sitemap is named where the site's address is known: from Astro's
// `site`, which a publish gives a static build.
export const GET: APIRoute = ({ site }) => {
	const base = site;
	const sitemap = base ? `\nSitemap: ${new URL("/sitemap-index.xml", base).href}\n` : "";
	return new Response(`User-agent: *\nAllow: /\n${sitemap}`, { headers: { "content-type": "text/plain; charset=utf-8" } });
};
