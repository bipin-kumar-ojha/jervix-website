export const SITE_URL = "https://www.jervix.com";
export const BRAND_NAME = "Jervix Technologies";
export const BRAND_ALTERNATE_NAME = "Jervix";
export const BRAND_LEGAL_NAME = "Jervix Technologies (MSME Registered)";
export const LOGO_PATH = "/assets/logo.png";
export const LOGO_URL = `${SITE_URL}${LOGO_PATH}`;
export const FOUNDER_NAME = "Bipin Kumar";
export const PHONE_DISPLAY = "+91-9507693321";
export const PHONE_HREF = "tel:+919507693321";
export const WHATSAPP_NUMBER = "919507693321";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const EMAIL_SALES = "sales@jervix.com";
export const EMAIL_INFO = "info@jervix.com";

export const SOCIAL_LINKS = [
  "https://www.youtube.com/@JervixTechnologies",
  "https://www.instagram.com/jervix_technologies",
  "https://www.linkedin.com/company/jervix/",
];

export const INDIA_CITIES = [
  "New Delhi",
  "Patna",
  "Bengaluru",
  "Mumbai",
  "Hyderabad",
  "Pune",
  "Noida",
  "Gurugram",
  "Kolkata",
  "Chennai",
];

export const GLOBAL_MARKETS = [
  "United States",
  "United Kingdom",
  "Europe",
  "Australia",
  "Singapore",
  "United Arab Emirates",
];

export const AREA_SERVED = [
  { "@type": "Country", name: "India" },
  ...INDIA_CITIES.map((city) => ({ "@type": "City", name: city })),
  ...GLOBAL_MARKETS.map((market) => ({
    "@type": market === "Europe" ? "Place" : "Country",
    name: market,
  })),
];

export type CatalogServiceOffer = {
  name: string;
  description: string;
  url: string;
};

export const BRAND_ADDRESS_HQ = {
  "@type": "PostalAddress",
  streetAddress: "B-44, GD Colony, Mayur Vihar Phase 3",
  addressLocality: "New Delhi",
  addressRegion: "Delhi",
  postalCode: "110096",
  addressCountry: "IN",
};

export const BRAND_PATNA_BRANCH = {
  "@type": "LocalBusiness",
  name: `${BRAND_NAME} — Patna Branch Office`,
  telephone: PHONE_DISPLAY,
  email: EMAIL_INFO,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Road No-12, Kurji Vikash Nagar",
    addressLocality: "Patna",
    addressRegion: "Bihar",
    addressCountry: "IN",
  },
};

export function buildOrganizationSchema(
  servicesCatalog: CatalogServiceOffer[] = [],
  pageUrl = `${SITE_URL}/`
) {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${SITE_URL}/#organization`,
    name: BRAND_NAME,
    alternateName: BRAND_ALTERNATE_NAME,
    legalName: BRAND_LEGAL_NAME,
    url: pageUrl,
    logo: LOGO_URL,
    image: LOGO_URL,
    description:
      "Jervix Technologies is an MSME-registered IT & Applied AI company in New Delhi & Patna building custom software, AI assistants & RAG systems, web & mobile apps, SaaS platforms, and cloud solutions.",
    founder: {
      "@type": "Person",
      name: FOUNDER_NAME,
    },
    telephone: PHONE_DISPLAY,
    email: EMAIL_SALES,
    sameAs: SOCIAL_LINKS,
    address: BRAND_ADDRESS_HQ,
    department: BRAND_PATNA_BRANCH,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: PHONE_DISPLAY,
        email: EMAIL_SALES,
        contactType: "sales",
        areaServed: ["IN", "US", "GB", "AU", "SG", "AE"],
        availableLanguage: ["English", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        telephone: PHONE_DISPLAY,
        email: EMAIL_INFO,
        contactType: "customer support",
        areaServed: ["IN", "US", "GB", "AU", "SG", "AE"],
        availableLanguage: ["English", "Hindi"],
      },
    ],
    areaServed: AREA_SERVED,
    ...(servicesCatalog.length > 0
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Jervix Technologies Software, AI & Digital Growth Services",
            itemListElement: servicesCatalog.map((item) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: item.name,
                description: item.description,
                url: item.url,
                areaServed: "Worldwide",
              },
            })),
          },
        }
      : {}),
  };
}

export const JERVIX_ONE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "JervixOne",
  url: "https://one.jervix.com",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "Workforce, Project & Organization Management Platform developed by Jervix Technologies.",
  publisher: {
    "@type": "Organization",
    name: BRAND_NAME,
    url: `${SITE_URL}/`,
  },
};
