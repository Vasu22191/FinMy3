import { brandName, contactEmail, pages, siteOrigin, tagline } from "./seo";
import { serviceContent, serviceSlugs } from "./service-content";

export function sitemapResponse() {
  const paths = [...Object.keys(pages), ...serviceSlugs.map((slug) => "/services/" + slug)];
  const locations = paths.map((path) => "  <url><loc>" + siteOrigin + path + "</loc></url>");
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...locations,
    "</urlset>",
    "",
  ].join("\n");

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}

export function llmsResponse(full: boolean) {
  const text = [
    "# " + brandName,
    "",
    "> FinMy3Global (FinMy3) provides financial consulting, accounting, reporting, and planning support for startups, small businesses, growing companies, and international businesses.",
    "",
    tagline,
    "",
    "## Official website",
    "",
    ...Object.entries(pages).map(
      ([path, page]) => "- [" + page.label + "](" + siteOrigin + path + "): " + page.description,
    ),
    "",
    "Email: " + contactEmail + ". Use the public Contact page to send a business enquiry.",
    "",
    "## Services",
    "",
    ...serviceSlugs.map((slug) => {
      const service = serviceContent[slug];
      const link = "[" + service.name + "](" + siteOrigin + "/services/" + slug + ")";
      if (!full) return "- " + link + ": " + service.description;
      return [
        "### " + link,
        "",
        service.description,
        "",
        service.problem,
        "",
        ...service.offerings.map((offering) => "- " + offering),
        "",
        "Who it helps: " + service.audience,
        "",
        service.benefit,
        "",
        ...service.faq.flatMap(([question, answer]) => ["#### " + question, "", answer, ""]),
      ].join("\n");
    }),
    "",
    ...(full
      ? []
      : [
          "## Frequently asked questions",
          "",
          ...(
            [
              "virtual-cfo",
              "accounting-bookkeeping",
              "financial-modelling-strategy",
              "financial-reporting",
            ] as const
          ).flatMap((slug) => {
            const [question, answer] = serviceContent[slug].faq[0];
            return ["### " + question, "", answer, ""];
          }),
          "- [Full service reference](" + siteOrigin + "/llms-full.txt)",
          "",
        ]),
  ].join("\n");

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
