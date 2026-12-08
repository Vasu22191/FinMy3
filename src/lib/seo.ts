import { serviceContent, type ServiceSlug } from "./service-content";

export const siteOrigin = "https://finmy3global.com";
export const brandName = "FinMy3Global";
export const contactEmail = "contact@finmy3global.com";
export const tagline = "Smarter Financial Decisions. Stronger Businesses.";
export const socialImage = siteOrigin + "/finmy3global-logo.png";

export const pages = {
  "/": {
    label: "Home",
    title: "Financial Consulting & Virtual CFO Services | FinMy3Global",
    description:
      "FinMy3Global provides financial consulting, accounting and bookkeeping, virtual CFO support, and financial planning for startups and growing businesses.",
  },
  "/services": {
    label: "Services",
    title: "Financial Consulting Services for Businesses | FinMy3Global",
    description:
      "Explore accounting, virtual CFO, tax compliance support, financial reporting, modelling, budgeting, and cash flow services from FinMy3Global.",
  },
  "/solutions": {
    label: "Business Solutions",
    title: "Financial Consulting for Startups & Small Businesses | FinMy3Global",
    description:
      "Explore financial planning, reporting, and cash flow support for startups, small businesses, growing companies, and international businesses.",
  },
  "/about": {
    label: "About FinMy3",
    title: "About FinMy3Global | Business Financial Consulting",
    description:
      "Learn how FinMy3Global helps business owners organize financial records, understand performance, and plan their next decisions.",
  },
  "/contact": {
    label: "Contact",
    title: "Contact FinMy3Global | Financial Services Enquiries",
    description:
      "Send a business enquiry to FinMy3Global about accounting, virtual CFO, reporting, financial planning, cash flow, or tax compliance support.",
  },
  "/privacy-policy": {
    label: "Privacy Policy",
    title: "Privacy Policy | FinMy3Global",
    description:
      "Learn what information the FinMy3Global enquiry form collects, how it is used, and how to contact FinMy3Global with privacy questions.",
  },
  "/terms-conditions": {
    label: "Terms and Conditions",
    title: "Terms and Conditions | FinMy3Global",
    description:
      "Read the terms for using the FinMy3Global website, sending business enquiries, and relying on general financial information.",
  },
} as const;

type PagePath = keyof typeof pages;
const organizationId = siteOrigin + "/#organization";
const websiteId = siteOrigin + "/#website";

export function breadcrumbs(path: PagePath, serviceSlug?: ServiceSlug) {
  if (path === "/") return [];
  const trail = [
    { name: pages["/"].label, url: "/" },
    { name: pages[path].label, url: path },
  ];
  return serviceSlug
    ? [...trail, { name: serviceContent[serviceSlug].name, url: "/services/" + serviceSlug }]
    : trail;
}

function verificationMeta(name: string, token: string | undefined) {
  return token && /^[\w-]+$/.test(token) ? [{ name, content: token }] : [];
}

export function pageHead(path: PagePath, serviceSlug?: ServiceSlug) {
  const service = serviceSlug ? serviceContent[serviceSlug] : undefined;
  const { title, description } = service
    ? { title: service.name + " | " + brandName, description: service.description }
    : pages[path];
  const url = siteOrigin + (service ? "/services/" + serviceSlug : path);
  const trail = breadcrumbs(path, serviceSlug);
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: brandName,
      alternateName: "FinMy3",
      url: siteOrigin + "/",
      logo: socialImage,
      slogan: tagline,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "business enquiries",
        url: siteOrigin + "/contact",
        email: contactEmail,
        availableLanguage: "English",
      },
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteOrigin + "/",
      name: brandName,
      alternateName: "FinMy3",
      inLanguage: "en",
      publisher: { "@id": organizationId },
    },
    {
      "@type": "WebPage",
      "@id": url + "#webpage",
      url,
      name: title,
      description,
      inLanguage: "en",
      isPartOf: { "@id": websiteId },
      ...(trail.length ? { breadcrumb: { "@id": url + "#breadcrumb" } } : {}),
      ...(service ? { mainEntity: { "@id": url + "#service" } } : {}),
    },
  ];

  if (trail.length) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": url + "#breadcrumb",
      itemListElement: trail.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: siteOrigin + item.url,
      })),
    });
  }

  if (service) {
    graph.push({
      "@type": "Service",
      "@id": url + "#service",
      name: service.name,
      description,
      url,
      provider: { "@id": organizationId },
    });
  }

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:site_name", content: brandName },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: socialImage },
      { property: "og:image:alt", content: "FinMy3Global logo" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: socialImage },
      { name: "twitter:image:alt", content: "FinMy3Global logo" },
      ...(path === "/"
        ? [
            ...verificationMeta(
              "google-site-verification",
            import.meta.env.VITE_GOOGLE_SITE_VERIFICATION,
            ),
          ...verificationMeta("msvalidate.01", import.meta.env.VITE_BING_SITE_VERIFICATION),
          ]
        : []),
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(
          /</g,
          "\\u003c",
        ),
      },
    ],
  };
}
