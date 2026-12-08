import { createFileRoute } from "@tanstack/react-router";
import { AUDIENCES, ARTICLES, DEFAULT_SETTINGS } from "@/lib/firm-data";
import { LEGAL } from "@/lib/legal";

const paths = [
  "/",
  "/about",
  "/services",
  "/who-we-serve",
  "/our-approach",
  "/insights",
  "/frequently-asked-questions",
  "/contact",
  "/clients",
  "/resources",
  ...DEFAULT_SETTINGS.publishedServices.map((slug) => `/services/${slug}`),
  ...AUDIENCES.map((audience) => `/who-we-serve/${audience.slug}`),
  ...ARTICLES.map((article) => `/insights/${article.slug}`),
  ...LEGAL.map((doc) => doc.path),
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = new URL(request.url).origin;
        const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `<url><loc>${origin}${path}</loc></url>`).join("\n")}
</urlset>`;
        return new Response(body, {
          headers: { "content-type": "application/xml; charset=utf-8" },
        });
      },
    },
  },
});

