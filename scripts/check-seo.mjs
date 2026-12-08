import assert from "node:assert/strict";
import { JSDOM } from "jsdom";

const server = new URL(process.argv[2] ?? "http://127.0.0.1:4173");
const canonical = "https://finmy3global.com";
const fetchPath = (path, options) => fetch(new URL(path, server), options);

if (server.origin === canonical) {
  const path = "/services/virtual-cfo?source=check";
  const apex = await fetchPath(path, { redirect: "manual" });
  assert.equal(
    apex.status,
    200,
    "The HTTPS apex must serve the page directly. Check Vercel's domain redirect settings.",
  );

  const www = await fetch("https://www.finmy3global.com" + path, { redirect: "manual" });
  assert.equal(www.status, 308, "Vercel must permanently redirect www to the HTTPS apex.");
  assert.equal(www.headers.get("location"), canonical + path);
}

const sitemapResponse = await fetchPath("/sitemap.xml");
assert.equal(sitemapResponse.status, 200);
assert.match(sitemapResponse.headers.get("content-type"), /application\/xml/);
const sitemap = new JSDOM(await sitemapResponse.text(), { contentType: "application/xml" });
const namespace = "http://www.sitemaps.org/schemas/sitemap/0.9";
assert.equal(sitemap.window.document.documentElement.namespaceURI, namespace);
const urls = [...sitemap.window.document.getElementsByTagNameNS(namespace, "loc")].map(
  (tag) => new URL(tag.textContent),
);
sitemap.window.close();
const paths = new Set(urls.map(({ pathname }) => pathname));
assert.equal(paths.size, urls.length, "duplicate sitemap entry");
assert(paths.has("/") && paths.has("/services") && paths.has("/contact"));
assert.equal([...paths].filter((path) => path.startsWith("/services/")).length, 5);
for (const [oldSlug, replacement] of [
  ["mis-reporting", "financial-reporting"],
  ["budgeting-forecasting", "virtual-cfo"],
  ["cash-flow-management", "virtual-cfo"],
  ["financial-planning-analysis", "virtual-cfo"],
]) {
  const oldPath = "/services/" + oldSlug;
  assert(!paths.has(oldPath));
  const response = await fetchPath(oldPath + "?source=check", { redirect: "manual" });
  assert.equal(response.status, 308, oldPath);
  const location = new URL(response.headers.get("location"), server);
  assert.equal(location.pathname + location.search, "/services/" + replacement + "?source=check");
}

const titles = new Set();
const descriptions = new Set();
let links = 0;
for (const url of urls) {
  assert.equal(url.href, canonical + url.pathname);
  const response = await fetchPath(url.pathname, { redirect: "manual" });
  assert.equal(response.status, 200, url.pathname);
  assert(!/noindex/i.test(response.headers.get("x-robots-tag") ?? ""), url.pathname);

  // jsdom never runs page scripts here. Validate the original server response.
  const dom = new JSDOM(await response.text(), { url: url.href });
  const doc = dom.window.document;
  const read = (selector, attribute = "content") => {
    const elements = doc.querySelectorAll(selector);
    assert.equal(elements.length, 1, url.pathname + " " + selector);
    const value = elements[0].getAttribute(attribute);
    assert(value, url.pathname + " " + selector + " missing value");
    return value;
  };
  assert.equal(doc.documentElement.lang, "en");
  assert.equal(doc.querySelectorAll("main h1").length, 1, url.pathname);
  assert(doc.querySelector("main").textContent.trim().length > 100, url.pathname);
  assert.equal(doc.querySelectorAll("head title").length, 1, url.pathname);
  assert(doc.title && !titles.has(doc.title), url.pathname + " duplicate title");
  titles.add(doc.title);
  const description = read('head meta[name="description"]');
  assert(!descriptions.has(description), url.pathname + " duplicate description");
  descriptions.add(description);
  assert.equal(read('head link[rel="canonical"]', "href"), url.href);
  assert.equal(read('head meta[property="og:url"]'), url.href);
  assert.equal(read('head meta[property="og:title"]'), doc.title);
  assert.equal(read('head meta[property="og:description"]'), description);
  assert.equal(read('head meta[name="twitter:title"]'), doc.title);
  assert.equal(read('head meta[name="twitter:description"]'), description);
  assert(read('head meta[property="og:image"]').startsWith(canonical + "/"));
  assert(read('head meta[name="twitter:card"]'));
  assert(
    ![...doc.querySelectorAll('meta[name="robots"]')].some((tag) => /noindex/i.test(tag.content)),
    url.pathname,
  );

  const structured = doc.querySelectorAll('head script[type="application/ld+json"]');
  assert.equal(structured.length, 1, url.pathname);
  const schema = JSON.parse(structured[0].textContent);
  assert.equal(schema["@context"], "https://schema.org");
  const byType = new Map(schema["@graph"].map((item) => [item["@type"], item]));
  assert.equal(byType.get("WebPage").url, url.href);
  assert.equal(byType.get("WebSite").publisher["@id"], byType.get("Organization")["@id"]);
  assert.equal(byType.get("Organization").contactPoint["@type"], "ContactPoint");
  if (url.pathname.startsWith("/services/")) {
    const trail = byType.get("BreadcrumbList").itemListElement;
    assert.equal(trail.at(-1).item, url.href);
    assert.equal(doc.querySelectorAll('nav[aria-label="Breadcrumb"] li').length, trail.length);
    assert.equal(byType.get("Service").name, doc.querySelector("h1").textContent);
    assert.equal(byType.get("Service").url, url.href);
    assert(doc.querySelector("main").textContent.includes("Frequently asked questions"));
    assert(doc.querySelector('main a[href="/contact"]'));
  } else {
    assert(!byType.has("BreadcrumbList"), url.pathname);
    assert(!doc.querySelector('nav[aria-label="Breadcrumb"]'), url.pathname);
  }
  if (url.pathname === "/contact") {
    assert(doc.querySelector("main form"), "enquiry form missing from initial HTML");
    assert(doc.querySelector('main a[href^="mailto:"]'));
  }
  for (const anchor of doc.querySelectorAll("a[href]")) {
    const target = new URL(anchor.getAttribute("href"), url);
    if (target.origin !== canonical) continue;
    assert(paths.has(target.pathname), url.pathname + " links to " + target.pathname);
    if (target.pathname === url.pathname && target.hash) {
      assert(doc.getElementById(target.hash.slice(1)), url.pathname + " broken fragment");
    }
    links++;
  }
  dom.window.close();
}

for (const path of ["/missing-seo-check", "/services/not-a-service", "/services/constructor"]) {
  const response = await fetchPath(path, { redirect: "manual" });
  assert.equal(response.status, 404, path);
  const doc = new JSDOM(await response.text());
  assert(!doc.window.document.querySelector('link[rel="canonical"]'), path);
  assert.equal(doc.window.document.querySelector('meta[name="robots"]')?.content, "noindex", path);
  doc.window.close();
}

const slash = await fetchPath("/services/?source=check", { redirect: "manual" });
assert.equal(slash.status, 308);
assert.equal(new URL(slash.headers.get("location"), server).pathname, "/services");
assert.equal(new URL(slash.headers.get("location"), server).search, "?source=check");

const robots = await fetchPath("/robots.txt");
assert.equal(robots.status, 200);
const groups = (await robots.text()).trim().split(/\r?\n\r?\n/);
assert(groups.includes("Sitemap: " + canonical + "/sitemap.xml"));
for (const name of ["Googlebot", "Bingbot", "OAI-SearchBot", "PerplexityBot", "Claude-SearchBot"]) {
  assert(
    groups.some((group) => group.replace(/\r/g, "") === "User-agent: " + name + "\nAllow: /"),
    name,
  );
}
for (const name of ["GPTBot", "Google-Extended", "ClaudeBot", "CCBot"]) {
  assert(
    groups.some((group) => group.replace(/\r/g, "") === "User-agent: " + name + "\nDisallow: /"),
    name,
  );
}

for (const path of ["/llms.txt", "/llms-full.txt"]) {
  const response = await fetchPath(path);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /text\/plain/);
  const body = await response.text();
  for (const url of urls) assert(body.includes("(" + url.href + ")"), path + " " + url.href);
  assert(body.includes("contact@finmy3global.com"));
  assert(body.includes("What is a virtual CFO?"));
}

// Malformed input is rejected locally, before any upstream submission.
const enquiry = await fetchPath("/api/enquiry", {
  method: "POST",
  headers: { "Content-Type": "application/json", Origin: server.origin },
  body: "{",
});
assert([400, 503].includes(enquiry.status));
assert.equal((await enquiry.json()).ok, false);
console.log(
  `Verified ${urls.length} initial HTML responses, ${links} internal links, 3 HTTP 404s, slash redirect, sitemap, robots, crawler references, and enquiry response (HTTP ${enquiry.status}).`,
);
