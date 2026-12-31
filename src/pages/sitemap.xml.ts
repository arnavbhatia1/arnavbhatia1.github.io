import type { APIRoute } from "astro";
import { NAV_LINKS } from "../lib/site-config";

export const GET: APIRoute = ({ site }) => {
  const urls = NAV_LINKS.map((link) => `<url><loc>${new URL(link.href, site)}</loc></url>`).join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`
  );
};
