// JSON-LD structured data for Clavo AI. Helps search engines and AI answer
// engines understand the organization, the site, and the product. All URLs are
// absolute (required by schema.org) and align with the layout's metadataBase.

export const SITE_URL = "https://clavo-ai.com";
export const SITE_NAME = "Clavo AI";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/clavo-logo.png`,
  description:
    "Clavo AI is an AI recruitment software and hiring intelligence platform for the GCC, with built-in Emiratization and Saudization compliance, nationalization tracking, and a Talent Passport.",
  areaServed: ["AE", "SA", "QA", "KW", "BH", "OM"],
} as const;

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  description:
    "AI recruitment software and GCC hiring intelligence platform with built-in Emiratization and Saudization compliance.",
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en",
} as const;

export const softwareApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#software`,
  name: SITE_NAME,
  url: SITE_URL,
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Recruitment & Compliance Software",
  operatingSystem: "Web",
  description:
    "AI recruitment software for the GCC: hiring intelligence, AI CV screening and video interviews, plus built-in Emiratization and Saudization compliance, a nationalization compliance tracker, and Talent Passport.",
  publisher: { "@id": `${SITE_URL}/#organization` },
  keywords:
    "AI Recruitment Software GCC, Hiring Intelligence Platform, Talent Passport, Emiratization Compliance Software, Saudization Compliance Software, Nationalization Compliance Tracker, GCC Recruitment Platform",
  // Truthful to the current pricing page: Core $499 and Scale $999 founder
  // prices; Enterprise is custom-quoted, so it's excluded from the range.
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "USD",
    lowPrice: "499",
    highPrice: "999",
    offerCount: 2,
    url: `${SITE_URL}/pricing`,
  },
} as const;
