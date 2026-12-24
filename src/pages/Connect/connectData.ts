import { siteUrl } from "../../data/services";

export const CONNECT_CONTACT = {
  company: "Jervix Technologies",
  tagline: "From Idea to Impact",
  website: "https://www.jervix.com",
  phoneDisplay: "+91-9507693321",
  phoneHref: "tel:+919507693321",
  whatsappNumber: "919507693321",
  whatsappPrefill:
    "Hi Jervix Technologies, I reached you from your website and would like to discuss a project.",
  salesEmail: "sales@jervix.com",
  infoEmail: "info@jervix.com",
  jervixOneUrl: "https://one.jervix.com",
} as const;

function formatUtmPhrase(raw: string): string {
  return raw
    .trim()
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function getWhatsAppGreeting(search?: string): {
  intro: string;
  fullMessage: string;
} {
  const queryString =
    search !== undefined
      ? search
      : typeof window !== "undefined"
        ? window.location.search
        : "";
  const params = new URLSearchParams(queryString || "");
  const utmSource = (params.get("utm_source") || "").trim();
  const utmMedium = (params.get("utm_medium") || "").trim();
  const utmCampaign = (params.get("utm_campaign") || "").trim();
  const sourceParam = (params.get("source") || "").trim();

  const lowerSource = utmSource.toLowerCase();
  const lowerMedium = utmMedium.toLowerCase();
  const lowerSourceParam = sourceParam.toLowerCase();

  const isVisitingCardQr =
    lowerSource === "visiting_card" ||
    lowerSourceParam === "visiting_card" ||
    (lowerMedium === "qr" &&
      (!lowerSource || lowerSource === "visiting_card" || lowerSource === "card"));

  if (isVisitingCardQr) {
    return {
      intro: "Hi Jervix Technologies, I found you through your visiting card.",
      fullMessage:
        "Hi Jervix Technologies, I found you through your visiting card and would like to discuss a project.",
    };
  }

  const primaryChannel = utmSource || utmMedium || sourceParam;
  if (primaryChannel || utmCampaign) {
    const channelPhrase = formatUtmPhrase(primaryChannel);
    const campaignPhrase = formatUtmPhrase(utmCampaign);

    let sourceWording = "";
    if (
      channelPhrase &&
      campaignPhrase &&
      channelPhrase.toLowerCase() !== campaignPhrase.toLowerCase()
    ) {
      sourceWording = `${channelPhrase} (${campaignPhrase})`;
    } else {
      sourceWording = channelPhrase || campaignPhrase;
    }

    return {
      intro: `Hi Jervix Technologies, I reached you via ${sourceWording}.`,
      fullMessage: `Hi Jervix Technologies, I reached you via ${sourceWording} and would like to discuss a project.`,
    };
  }

  return {
    intro: "Hi Jervix Technologies, I reached you from your website.",
    fullMessage:
      "Hi Jervix Technologies, I reached you from your website and would like to discuss a project.",
  };
}

export function buildWhatsAppUrl(customMessage?: string, search?: string): string {
  const defaultMessage = getWhatsAppGreeting(search).fullMessage;
  const text = encodeURIComponent(
    customMessage && customMessage.trim().length > 0
      ? customMessage.trim()
      : defaultMessage
  );
  return `https://wa.me/${CONNECT_CONTACT.whatsappNumber}?text=${text}`;
}

export function buildVCardContent(): string {
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "FN:Jervix Technologies",
    "ORG:Jervix Technologies",
    `TEL;TYPE=WORK,VOICE:${CONNECT_CONTACT.phoneDisplay}`,
    `EMAIL;TYPE=WORK,PREF:${CONNECT_CONTACT.salesEmail}`,
    `EMAIL;TYPE=WORK:${CONNECT_CONTACT.infoEmail}`,
    `URL:${CONNECT_CONTACT.website}`,
    "ADR;TYPE=WORK:;;B-44, Mayur Vihar Phase 3;New Delhi;;110096;India",
    "NOTE:Websites, Mobile Apps, SaaS Development, AI Automation & Digital Marketing.",
    "END:VCARD",
  ].join("\r\n");
}

export type WhyItem = {
  icon: "pricing" | "speed" | "support";
  title: string;
  description: string;
};

export const whyJervixItems: WhyItem[] = [
  {
    icon: "pricing",
    title: "Fair pricing",
    description:
      "Startup-friendly pricing with clear scope and milestones, so you know what you pay for from day one.",
  },
  {
    icon: "speed",
    title: "Fast delivery",
    description:
      "Focused weekly sprints and working demos help you launch sooner without cutting corners.",
  },
  {
    icon: "support",
    title: "Ongoing support",
    description:
      "We stay with you after launch for updates, bug fixes, and improvements as your business grows.",
  },
];

export type ServiceItem = {
  icon: "web" | "mobile" | "saas" | "ai" | "marketing" | "design";
  title: string;
  benefit: string;
  href: string;
  linkLabel: string;
};

export const connectServices: ServiceItem[] = [
  {
    icon: "web",
    title: "Websites and web apps",
    benefit: "Fast, mobile-ready websites and portals built to turn visitors into customers.",
    href: "/services/web-applications",
    linkLabel: "Explore web development",
  },
  {
    icon: "mobile",
    title: "Mobile apps",
    benefit: "Smooth Android and iOS apps built for your customers and field teams.",
    href: "/services/mobile-applications",
    linkLabel: "Explore mobile app development",
  },
  {
    icon: "saas",
    title: "SaaS development",
    benefit: "Scalable cloud products with user roles, billing, and clean dashboards.",
    href: "/services/saas-development",
    linkLabel: "Explore SaaS development",
  },
  {
    icon: "ai",
    title: "AI automation",
    benefit: "Smart assistants and workflow automation that save hours of manual work.",
    href: "/services/ai-development",
    linkLabel: "Explore AI automation",
  },
  {
    icon: "marketing",
    title: "Digital marketing",
    benefit: "Search, content, and ad campaigns focused on bringing qualified leads.",
    href: "/services/digital-marketing",
    linkLabel: "Explore digital marketing",
  },
  {
    icon: "design",
    title: "UI/UX design",
    benefit: "Clear, modern screens that make your product easy to use from day one.",
    href: "/services",
    linkLabel: "View all design and build services",
  },
];

export type BuildCategoryId = "saas" | "ai" | "marketing";

export type BuildExampleIconName =
  | "crm"
  | "booking"
  | "invoice"
  | "dashboard"
  | "chatbot"
  | "followup"
  | "assistant"
  | "reports"
  | "funnel"
  | "seo"
  | "ads"
  | "broadcast";

export type BuildCategory = {
  id: BuildCategoryId;
  label: string;
  examples: Array<{
    icon: BuildExampleIconName;
    title: string;
    description: string;
  }>;
};

export const buildCategories: BuildCategory[] = [
  {
    id: "saas",
    label: "SaaS products",
    examples: [
      {
        icon: "crm",
        title: "CRM",
        description: "Track leads, client calls, pipelines, and follow-ups in one place.",
      },
      {
        icon: "booking",
        title: "Booking and appointment system",
        description: "Let customers pick slots, pay online, and receive automatic reminders.",
      },
      {
        icon: "invoice",
        title: "Invoicing and billing tool",
        description: "Generate invoices, track due payments, and manage recurring subscriptions.",
      },
      {
        icon: "dashboard",
        title: "Management dashboards",
        description: "Monitor sales, team tasks, and daily operations in real time.",
      },
    ],
  },
  {
    id: "ai",
    label: "AI automation",
    examples: [
      {
        icon: "chatbot",
        title: "WhatsApp chatbot",
        description: "Answer customer questions and capture qualified leads 24/7 on WhatsApp.",
      },
      {
        icon: "followup",
        title: "Lead follow-up automation",
        description: "Reply to new enquiries in seconds and route hot leads to your team.",
      },
      {
        icon: "assistant",
        title: "Support assistant",
        description: "Help customers and staff find accurate answers from your business docs.",
      },
      {
        icon: "reports",
        title: "Automatic reports",
        description: "Turn daily sales and team updates into clean summaries automatically.",
      },
    ],
  },
  {
    id: "marketing",
    label: "Marketing systems",
    examples: [
      {
        icon: "funnel",
        title: "Lead generation funnels",
        description: "Focused landing pages designed to convert ad clicks into real enquiries.",
      },
      {
        icon: "seo",
        title: "SEO and content",
        description: "Rank higher on Google for the services your customers search for.",
      },
      {
        icon: "ads",
        title: "Social media and ad campaigns",
        description: "Targeted Meta and Google ad campaigns built to bring steady leads.",
      },
      {
        icon: "broadcast",
        title: "Email and WhatsApp marketing",
        description: "Automated follow-ups and broadcasts that keep customers engaged.",
      },
    ],
  },
];

export const jervixMailFeatures = [
  "Reusable HTML template studio with dynamic merge tags",
  "CSV bulk import, manual contacts, and targeted groups",
  "Personalized receiver name & business in every email sent",
  "Live delivery, open, click, and bounce analytics dashboard",
];

export const jervixOneFeatures = [
  "Team hierarchy and role-based access control",
  "Task, milestone, and project execution tracking",
  "Live activity logs, attendance, and reporting",
  "Quick onboarding for growing companies",
];

export const partnershipPoints = [
  {
    title: "Shared goals",
    description:
      "You bring domain expertise, market access, or customers. We build, host, and run the technology.",
  },
  {
    title: "Shared growth",
    description:
      "Open to flexible partnership models, including revenue sharing built for long-term value.",
  },
  {
    title: "Transparent terms",
    description:
      "Clear ownership, roadmap, and profit-sharing terms agreed upfront before work begins.",
  },
];

export const sdlcSteps = [
  {
    step: "01",
    title: "Requirement analysis",
    description: "We listen to your goals and turn your idea into a clear list of features.",
  },
  {
    step: "02",
    title: "Planning and design",
    description: "You review wireframes, user flows, and a clear delivery timeline before coding starts.",
  },
  {
    step: "03",
    title: "Development",
    description: "We build in focused cycles and share working previews so you see steady progress.",
  },
  {
    step: "04",
    title: "Testing and quality checks",
    description: "Every screen, form, and workflow is tested across phones and desktops.",
  },
  {
    step: "05",
    title: "Deployment and launch",
    description: "We take your product live with domain, SSL, speed checks, and analytics ready.",
  },
  {
    step: "06",
    title: "Maintenance and support",
    description: "We support updates, improvements, and new features after launch.",
  },
];

export type PackageModeId = "ready" | "reference" | "custom";

export type WebsitePackageTier = {
  name: string;
  badge: string;
  price: string;
  summary: string;
  features: string[];
  featured?: boolean;
};

export type CustomPageRate = {
  title: string;
  tech: string;
  price: string;
  tag: string;
};

export const packageModes: Array<{
  id: PackageModeId;
  label: string;
  tagline: string;
  description: string;
  footnote: string;
  tiers?: WebsitePackageTier[];
  customRates?: CustomPageRate[];
}> = [
  {
    id: "ready",
    label: "Ready Theme",
    tagline: "Quick Launch",
    description:
      "Launch quickly with a curated Jervix website framework tailored to your brand copy, visuals, and business details on a proven layout.",
    footnote:
      "Includes copy, branding, and visual integration within the selected framework; structural layout changes and custom sections are scoped separately.",
    tiers: [
      {
        name: "Starter",
        badge: "Up to 5 pages",
        price: "Rs. 2,499",
        summary: "Home, About, Services, Portfolio, and Contact pages.",
        features: [
          "5 informational pages",
          "WhatsApp contact button",
          "Excel-compatible enquiry sheet",
          "Post-delivery update: Rs. 499 / page + GST",
        ],
      },
      {
        name: "Professional",
        badge: "Up to 10 pages",
        price: "Rs. 4,499",
        summary: "Ideal for institutes, clinics, and growing service firms.",
        featured: true,
        features: [
          "Up to 10 informational pages",
          "WhatsApp contact button",
          "Excel-compatible enquiry sheet",
          "Post-delivery update: Rs. 499 / page + GST",
        ],
      },
      {
        name: "Premium",
        badge: "Up to 15 pages",
        price: "Rs. 12,499",
        summary: "Full multi-section business presence with fast launch.",
        features: [
          "Up to 15 informational pages",
          "WhatsApp contact button",
          "Excel-compatible enquiry sheet",
          "Post-delivery update: Rs. 499 / page + GST",
        ],
      },
    ],
  },
  {
    id: "reference",
    label: "Client Reference Design",
    tagline: "Made to Your Reference",
    description:
      "A website designed around your reference, sample website, brand direction, or approved design brief.",
    footnote:
      "Scoped against the approved reference and requirements. Exact similarity depends on supplied assets, content, and technical feasibility.",
    tiers: [
      {
        name: "Starter",
        badge: "Up to 5 pages",
        price: "Rs. 9,999",
        summary: "Custom layout built around your chosen reference.",
        features: [
          "5 informational custom pages",
          "WhatsApp contact button",
          "Excel-compatible enquiry sheet",
          "Post-delivery update: Rs. 999 / page + GST",
        ],
      },
      {
        name: "Professional",
        badge: "Up to 10 pages",
        price: "Rs. 14,999",
        summary: "Custom design plus an admin panel to track incoming leads.",
        featured: true,
        features: [
          "Up to 10 pages with custom design",
          "WhatsApp contact button",
          "Excel enquiry data + admin lead panel",
          "Post-delivery update: Rs. 1,499 / page + GST",
        ],
      },
      {
        name: "Premium",
        badge: "Up to 15 pages",
        price: "Rs. 24,999",
        summary: "Complete tailored brand site with lead management panel.",
        features: [
          "Up to 15 pages with custom design",
          "WhatsApp contact button",
          "Excel enquiry data + admin lead panel",
          "Post-delivery update: Rs. 1,499 / page + GST",
        ],
      },
    ],
  },
  {
    id: "custom",
    label: "Custom & Dynamic",
    tagline: "Built Around Your Workflow",
    description:
      "For businesses needing editable pages, admin-controlled content, e-commerce, or ERP-style workflows. Priced transparently per page.",
    footnote:
      "Dynamic pages are managed via an admin panel; static pages show fixed content. Complex modules, third-party APIs, and payment gateways are estimated separately.",
    customRates: [
      {
        title: "Static Page: WordPress",
        tech: "Use case: Fixed informational page",
        price: "Rs. 999 / page",
        tag: "WordPress",
      },
      {
        title: "Dynamic Page: WordPress",
        tech: "Use case: Admin-managed content",
        price: "Rs. 1,999 / page",
        tag: "WordPress CMS",
      },
      {
        title: "Static Page: React / Angular / HTML",
        tech: "Use case: Fast fixed frontend page",
        price: "Rs. 1,499 / page",
        tag: "Frontend",
      },
      {
        title: "Dynamic Page: Custom Code",
        tech: "React / Angular, PHP, or Node.js",
        price: "Rs. 2,999 / page",
        tag: "Full-Stack",
      },
    ],
  },
];

export const hostingOptions = [
  {
    type: "client",
    title: "Client-side Hosting",
    badge: "You pay directly",
    description:
      "You arrange and pay your domain and hosting provider directly. Not billed by Jervix.",
    points: [
      "Full direct ownership of domain & hosting account",
      "Cloud file storage managed directly by client",
    ],
  },
  {
    type: "jervix",
    title: "Jervix Hosting Option",
    badge: "From Rs. 1,499 / year",
    description:
      "Managed annual hosting on Jervix infrastructure with renewal required to keep the site live.",
    points: [
      "Static website: Rs. 1,499 / year (+ 18% GST)",
      "Dynamic + database: Rs. 2,999 / year (+ 18% GST)",
    ],
  },
];

export const paymentAndScopeTerms = [
  "18% GST extra on all packages and services; proper GST invoice provided.",
  "Advance and milestone schedule is clearly stated in your written quotation before work begins.",
  "Domain registration, third-party hosting, cloud storage, paid themes/plugins, and SMS/WhatsApp API charges are billed separately.",
  "One-time development pricing covers the delivered website package (hosting and domain are renewed separately).",
];

export const contactTopics = [
  "Website",
  "Mobile App",
  "SaaS Product",
  "JervixMail",
  "AI Automation",
  "Digital Marketing",
] as const;

export const connectPageSeo = {
  title:
    "Jervix Technologies | Web Apps, AI Automation & Startup MVP Development Across India",
  description:
    "Partner with Jervix Technologies across India (Bengaluru, Delhi NCR, Mumbai, Hyderabad, Pune, Chennai, Kolkata, New Delhi, Patna & pan-India) for custom React/Next.js web apps, Applied AI & RAG solutions, UI/UX, and rapid MVP development. Book a free 15-min tech audit.",
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  canonicalUrl: `${siteUrl}/connect`,
  ogImage: `${siteUrl}/assets/logo.png`,
};

const indiaTargetCities = [
  "New Delhi",
  "Delhi",
  "Patna",
  "Bengaluru",
  "Mumbai",
  "Gurugram",
  "Noida",
  "Hyderabad",
  "Pune",
  "Chennai",
  "Kolkata",
  "Ahmedabad",
  "Jaipur",
  "Chandigarh",
  "Indore",
  "Lucknow",
  "Ranchi",
  "Kochi",
  "Bhubaneswar",
  "Surat",
];

export const connectSchemas = [
  {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${siteUrl}/#organization`,
    name: "Jervix Technologies",
    legalName: "Jervix Technologies (MSME Registered)",
    url: `${siteUrl}/connect`,
    logo: `${siteUrl}/assets/logo.png`,
    image: `${siteUrl}/assets/logo.png`,
    description:
      "MSME-registered Indian technology company founded by Bipin Kumar, delivering custom React & Next.js web and SaaS applications, Applied AI & RAG solutions, workflow automation, UI/UX design, and rapid startup MVP development across India.",
    founder: {
      "@type": "Person",
      name: "Bipin Kumar",
    },
    telephone: "+91-9507693321",
    email: "info@jervix.com",
    sameAs: [
      "https://www.youtube.com/@JervixTechnologies",
      "https://www.instagram.com/jervix_technologies",
      "https://www.linkedin.com/company/jervix/",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "B-44, GD Colony, Mayur Vihar Phase 3",
      addressLocality: "New Delhi",
      addressRegion: "Delhi",
      postalCode: "110096",
      addressCountry: "IN",
    },
    department: {
      "@type": "LocalBusiness",
      name: "Jervix Technologies — Patna Branch Office",
      telephone: "+91-9507693321",
      email: "info@jervix.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Road no-12, Kurji Vikash Nagar",
        addressLocality: "Patna",
        addressRegion: "Bihar",
        addressCountry: "IN",
      },
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91-9507693321",
        email: "info@jervix.com",
        contactType: "customer support",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        telephone: "+91-9507693321",
        email: "sales@jervix.com",
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    areaServed: [
      { "@type": "Country", name: "India" },
      ...indiaTargetCities.map((city) => ({
        "@type": "City",
        name: city,
      })),
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Jervix Technologies Core Services Across India",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Web & SaaS Application Development",
            description:
              "Custom React, Next.js, Angular, Node.js, Express, and MongoDB web applications and scalable multi-tenant SaaS platforms.",
            url: `${siteUrl}/services/web-applications`,
            areaServed: "India",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Applied AI, RAG Chatbots & Workflow Automation",
            description:
              "Custom RAG assistants, LLM fine-tuning, WhatsApp AI bots, and business workflow automation built around real company data.",
            url: `${siteUrl}/services/ai-development`,
            areaServed: "India",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Startup MVP Development & Architecture Consulting",
            description:
              "Rapid MVP engineering, milestone-driven SDLC delivery, and scalable cloud technical architecture consulting for startups.",
            url: `${siteUrl}/services/saas-development`,
            areaServed: "India",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "UI/UX Design & Digital Product Prototyping",
            description:
              "Modern UI/UX interfaces, interactive digital prototyping, and cohesive brand media assets built for high conversion.",
            url: `${siteUrl}/services`,
            areaServed: "India",
          },
        },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "JervixMail",
    url: `${siteUrl}/products/jervixmail`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "Personalized bulk email studio with reusable dynamic templates, contact group management, CSV import, and live delivery analytics.",
    offers: {
      "@type": "Offer",
      price: "499",
      priceCurrency: "INR",
      priceValidUntil: "2026-12-31",
    },
    publisher: {
      "@type": "Organization",
      name: "Jervix Technologies",
      url: siteUrl,
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "JervixOne",
    url: "https://one.jervix.com",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "All-in-one workforce, project, and organization management platform built by Jervix Technologies for growing teams.",
    publisher: {
      "@type": "Organization",
      name: "Jervix Technologies",
      url: siteUrl,
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Does Jervix Technologies work with startups across all cities in India?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. With headquarters in New Delhi and a branch office in Patna, Bihar, Jervix Technologies partners remotely with founders and businesses across Bengaluru, Delhi NCR, Gurugram, Noida, Mumbai, Hyderabad, Pune, Chennai, Kolkata, Ahmedabad, Jaipur, Chandigarh, Indore, Lucknow, Kochi, Bhubaneswar, Surat, Ranchi, and pan-India.",
        },
      },
      {
        "@type": "Question",
        name: "How fast do you build and launch a startup MVP or website?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Every engagement follows a clear 6-step Software Development Lifecycle with weekly milestone demos. After a free 15-minute tech audit and consultation, you receive a clear scope, delivery plan, and quote within 24 hours, enabling rapid launch without sacrificing quality.",
        },
      },
      {
        "@type": "Question",
        name: "What AI, SaaS, and web technologies do you specialize in?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We specialize in custom React, Next.js, Angular, Node.js, Express, and MongoDB engineering for web apps and SaaS platforms, as well as Applied AI solutions including custom RAG chatbots, LLM fine-tuning, WhatsApp automation, and UI/UX prototyping.",
        },
      },
      {
        "@type": "Question",
        name: "Do you offer ongoing technical partnership or revenue-sharing models?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Alongside startup-friendly milestone pricing, Jervix Technologies collaborates with companies on long-term technology and revenue-sharing partnerships where we build and operate the software while you focus on market growth.",
        },
      },
    ],
  },
];
