export type ServiceSummary = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: string;
  keyword: string;
  heroImage: string;
  heroImagePosition?: string;
};

export type ServiceDeliverable = {
  industry?: string;
  title: string;
  description: string;
};

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServicePageData = ServiceSummary & {
  seoTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroDescription: string;
  whatIsTitle: string;
  whatIsBody: string[];
  whatWeBuildTitle: string;
  whatWeBuild: ServiceDeliverable[];
  processTitle: string;
  process: Array<{
    title: string;
    description: string;
  }>;
  differentiatorsTitle: string;
  differentiators: Array<{
    title: string;
    description: string;
  }>;
  toolsTitle: string;
  tools: string[];
  faqs: ServiceFaq[];
  relatedServices: string[];
};

export const siteUrl = "https://www.jervix.com";
export const serviceOgImage = "/assets/logo.png";

type SdlcOverrides = {
  requirement: string;
  estimate: string;
  design: string;
  development: string;
  testing: string;
  deployment: string;
};

function buildSdlcProcess(notes: SdlcOverrides) {
  return [
    { title: "Requirement Analysis", description: notes.requirement },
    { title: "Estimate & Approval", description: notes.estimate },
    { title: "Design & Architecture", description: notes.design },
    { title: "Development", description: notes.development },
    { title: "Testing & QA", description: notes.testing },
    { title: "Deployment & Support", description: notes.deployment },
  ];
}

export const serviceSummaries: ServiceSummary[] = [
  {
    slug: "ai-development",
    title: "AI Development & RAG Automation",
    shortTitle: "AI Development",
    keyword: "AI development company India",
    icon: "/assets/mega-icons/ai-color.svg",
    heroImage: "/assets/jervix-who-we-are.png",
    heroImagePosition: "75% center",
    description:
      "Custom AI assistants, Retrieval-Augmented Generation (RAG), vector search, LLM fine-tuning, and AI workflow automation grounded in your business data.",
  },
  {
    slug: "custom-software",
    title: "Custom Software, Portals & APIs",
    shortTitle: "Custom Software",
    keyword: "custom software development company India",
    icon: "/assets/mega-icons/web-color.svg",
    heroImage: "/assets/jervix-service-custom-software.jpg",
    heroImagePosition: "80% center",
    description:
      "Tailored CRM/ERP systems, internal portals, management dashboards, REST/GraphQL APIs, and payment gateway integrations.",
  },
  {
    slug: "web-applications",
    title: "Web Application & Full-Stack Development",
    shortTitle: "Web Applications",
    keyword: "web application development company",
    icon: "/assets/generated-icons/web.svg",
    heroImage: "/assets/jervix-service-web-applications.jpg",
    heroImagePosition: "78% center",
    description:
      "Fast React, Next.js, Angular, and Node.js full-stack web apps, Figma-to-code interfaces, and Core Web Vitals optimization.",
  },
  {
    slug: "mobile-applications",
    title: "Mobile App & Backend Development",
    shortTitle: "Mobile Applications",
    keyword: "mobile app development company India",
    icon: "/assets/mega-icons/mobile-color.svg",
    heroImage: "/assets/jervix-service-mobile-applications.jpg",
    heroImagePosition: "82% center",
    description:
      "Cross-platform iOS & Android apps for customers, employees, and field teams backed by scalable APIs, push notifications, and offline sync.",
  },
  {
    slug: "saas-development",
    title: "SaaS Product & Multi-Tenant Platforms",
    shortTitle: "SaaS Development",
    keyword: "SaaS development company India",
    icon: "/assets/mega-icons/saas-color.svg",
    heroImage: "/assets/jervix-one-product-hero.png",
    heroImagePosition: "90% center",
    description:
      "Subscription SaaS platforms with multi-tenant architecture, RBAC roles, billing workflows, analytics, and MVP-to-scale roadmaps.",
  },
  {
    slug: "cloud-enterprise",
    title: "Cloud Solutions & Dedicated Teams",
    shortTitle: "Cloud & Enterprise",
    keyword: "cloud and enterprise software solutions",
    icon: "/assets/workflow-icons/launch-color.svg",
    heroImage: "/assets/jervix-execution-delivery.png",
    heroImagePosition: "center center",
    description:
      "Cloud infrastructure planning, enterprise software modernization, reporting pipelines, IT consulting, and dedicated engineering teams.",
  },
  {
    slug: "wordpress-ecommerce",
    title: "WordPress, WooCommerce & Shopify",
    shortTitle: "WordPress & Ecommerce",
    keyword: "WordPress development services India",
    icon: "/assets/jervix-icon/onboarding-icon.png",
    heroImage: "/assets/jervix-one-implementation.png",
    heroImagePosition: "center center",
    description:
      "Custom WordPress themes and plugins, ACF, Elementor, WooCommerce stores, and Shopify (Liquid) storefronts engineered for speed and security.",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing & SEO Services",
    shortTitle: "Digital Marketing",
    keyword: "digital marketing and SEO services India",
    icon: "/assets/mega-icons/marketing-color.svg",
    heroImage: "/assets/jervix-home-culture-trust-hero.png",
    heroImagePosition: "75% center",
    description:
      "Technical SEO, high-intent landing pages, paid search and social campaigns, conversion tracking, and full-funnel lead generation.",
  },
  {
    slug: "whatsapp-marketing",
    title: "WhatsApp Marketing & Automation",
    shortTitle: "WhatsApp Marketing",
    keyword: "WhatsApp marketing services India",
    icon: "/assets/jervix-icon/activity-logs-icon.png",
    heroImage: "/assets/blog3.jpeg",
    heroImagePosition: "75% 22%",
    description:
      "Compliant WhatsApp Business campaigns, automated lead nurturing flows, CRM webhook integrations, and instant customer alerts.",
  },
  {
    slug: "bulk-sms-marketing",
    title: "Bulk SMS & Transactional Alerts",
    shortTitle: "Bulk SMS Marketing",
    keyword: "bulk SMS marketing services India",
    icon: "/assets/jervix-icon/access-control-icon.png",
    heroImage: "/assets/jervix-contact-email-section.png",
    heroImagePosition: "70% 25%",
    description:
      "DLT-compliant promotional and transactional SMS campaigns, OTP delivery APIs, audience segmentation, and time-critical alerts.",
  },
];

export const aiDevelopmentPage: ServicePageData = {
  ...serviceSummaries[0],
  seoTitle: "AI Development, RAG & Workflow Automation Services | Jervix Technologies",
  metaDescription:
    "Leading AI development company in India. Jervix Technologies builds Generative AI & RAG systems, custom AI assistants, vector databases, LLM fine-tuning, and workflow automation.",
  heroTitle: "AI Development, RAG & Workflow Automation by Jervix Technologies",
  heroDescription:
    "Deploy trustworthy AI assistants, custom AI agents, Retrieval-Augmented Generation (RAG) knowledge systems, and AI workflow automation grounded in your company data—built for teams across India and worldwide.",
  whatIsTitle: "Generative AI, RAG & Workflow Intelligence That Works in Production",
  whatIsBody: [
    "As an applied AI development company in India, Jervix Technologies builds Generative AI & RAG development services that go far beyond generic chat demos. We connect foundation models directly to your internal documents, databases, CRMs, and support systems using vector database integration so responses stay factual, traceable, and aligned with company policy.",
    "Whether you need custom AI assistant development, domain-specific LLM fine-tuning, prediction tools, or hallucination mitigation with structured evaluation guardrails, our engineers design maintainable AI systems that cut manual work and deliver measurable ROI across operations.",
  ],
  whatWeBuildTitle: "What We Build with Applied AI",
  whatWeBuild: [
    {
      industry: "Startups & SaaS",
      title: "Custom RAG Knowledge Assistants",
      description:
        "Semantic search and Q&A copilots backed by vector embeddings over product docs, SOPs, PDFs, and live databases with citation links.",
    },
    {
      industry: "Ecommerce & D2C",
      title: "AI Shopping & Support Agents",
      description:
        "Automated order-tracking assistants, smart product discovery bots, and catalog enrichment pipelines across web and WhatsApp.",
    },
    {
      industry: "Finance & Legal",
      title: "Document Extraction & Prediction Tools",
      description:
        "Automated KYC/invoice parsing, compliance summary generation, and anomaly detection with human-in-the-loop review.",
    },
    {
      industry: "Healthcare & Clinics",
      title: "Patient Intake & Scheduling Automation",
      description:
        "Structured triage assistants, appointment routing, and guarded knowledge responses with strict data privacy controls.",
    },
    {
      industry: "Logistics & Real Estate",
      title: "AI Lead Qualification & Dispatch Copilots",
      description:
        "Instant enquiry scoring, property matching, and automated shipment status summaries integrated directly into your CRM.",
    },
  ],
  processTitle: "Our 6-Step AI Engineering Process",
  process: buildSdlcProcess({
    requirement:
      "Audit your manual bottlenecks, data sources, privacy constraints, and accuracy thresholds to define high-impact AI workflows.",
    estimate:
      "Deliver a clear scope, model/hosting cost estimate, evaluation benchmarks, and milestone timeline before development starts.",
    design:
      "Design RAG chunking pipelines, vector schemas, prompt/tool interfaces, and hallucination mitigation guardrails.",
    development:
      "Build LLM orchestration, embedding pipelines, domain fine-tuning, API connectors, and admin review interfaces.",
    testing:
      "Run red-team prompt testing, retrieval precision checks, latency profiling, and human-evaluated output validation.",
    deployment:
      "Deploy securely to cloud infrastructure with usage telemetry, cost caps, model updates, and ongoing optimization.",
  }),
  differentiatorsTitle: "Why Choose Jervix Technologies for AI Development?",
  differentiators: [
    {
      title: "Hallucination Mitigation Built In",
      description:
        "We enforce strict RAG grounding, source citations, confidence fallbacks, and automated evaluation harnesses before launch.",
    },
    {
      title: "Full Data Ownership & Privacy",
      description:
        "Your proprietary embeddings, prompts, and fine-tuned weights stay isolated inside your own cloud or VPC environment.",
    },
    {
      title: "End-to-End Integration",
      description:
        "We connect AI agents directly into WhatsApp, internal CRM/ERP dashboards, email workflows, and REST APIs.",
    },
    {
      title: "Predictable Cost Architecture",
      description:
        "Smart caching, hybrid model routing, and prompt optimization keep token expenses predictable as usage scales.",
    },
  ],
  toolsTitle: "AI Frameworks, Vector Stores & Stack",
  tools: [
    "OpenAI & Anthropic APIs",
    "LangChain / LlamaIndex",
    "Pinecone & pgvector",
    "Python & FastAPI",
    "Node.js & TypeScript",
    "LLM Fine-Tuning & Evals",
    "WhatsApp & Webhook APIs",
    "Docker & Cloud GPUs",
  ],
  faqs: [
    {
      question: "How much does custom AI or RAG assistant development cost?",
      answer:
        "A focused RAG knowledge assistant or workflow automation MVP starts cleanly based on data sources and integrations, while enterprise multi-agent suites are scoped per milestone. You receive a fixed-scope estimate within 24 hours of discovery.",
    },
    {
      question: "How fast can Jervix build and launch an AI workflow?",
      answer:
        "A working RAG prototype or AI automation pipeline typically launches in 2 to 4 weeks, with production hardening, guardrails, and CRM integrations completed over subsequent sprint milestones.",
    },
    {
      question: "How do you prevent AI hallucinations on sensitive business data?",
      answer:
        "We combine strict Retrieval-Augmented Generation (RAG) grounding, metadata filtering, deterministic tool calls, confidence thresholds, and citation checks so responses only state verifiable facts from your data.",
    },
    {
      question: "Do we own the source code, prompts, and vector database?",
      answer:
        "Yes. Upon project completion, full IP ownership of custom code, integration logic, prompt templates, and your vector database belongs 100% to your company.",
    },
    {
      question: "Do you provide ongoing support and model upgrades after launch?",
      answer:
        "Yes. We monitor retrieval quality, update models as faster or more economical versions release, and add new data connectors on an ongoing support plan.",
    },
  ],
  relatedServices: ["custom-software", "saas-development", "whatsapp-marketing"],
};

export const customSoftwarePage: ServicePageData = {
  ...serviceSummaries[1],
  seoTitle: "Custom Software, Portals, Dashboards & API Integration | Jervix Technologies",
  metaDescription:
    "Trusted custom software development company in India. Jervix Technologies engineers custom CRM/ERP portals, management dashboards, REST/GraphQL APIs, and payment integrations.",
  heroTitle: "Custom Software, Portals & Dashboards by Jervix Technologies",
  heroDescription:
    "Replace fragmented spreadsheets and rigid off-the-shelf software with bespoke business platforms, custom CRM/ERP systems, internal portals, management dashboards, and secure API integrations.",
  whatIsTitle: "Tailored Business Platforms Built Around Your Exact Workflows",
  whatIsBody: [
    "Off-the-shelf tools rarely match how fast-growing companies actually operate. As a custom software development company in India, Jervix Technologies builds purpose-fit business portals, role-based CRM/ERP systems, and operational dashboards designed specifically around your team structure, approvals, and reporting needs.",
    "From REST/GraphQL API engineering and Razorpay/Stripe payment gateway integration to legacy database modernization, we deliver maintainable software that unifies operations across departments in New Delhi, Patna, Bengaluru, and global teams.",
  ],
  whatWeBuildTitle: "What We Build for Growing Businesses",
  whatWeBuild: [
    {
      industry: "Startups & Agencies",
      title: "Client & Project Operations Portals",
      description:
        "Self-serve client portals with document sharing, milestone approvals, automated invoicing, and ticket tracking.",
    },
    {
      industry: "Real Estate & Services",
      title: "Custom CRM & Lead Management Systems",
      description:
        "Lead capture pipelines, follow-up reminders, broker/sales attribution, site-visit scheduling, and conversion dashboards.",
    },
    {
      industry: "Healthcare & Education",
      title: "Clinic, Lab & Institute ERP Platforms",
      description:
        "Patient/student records, fee billing, attendance tracking, digital report portals, and multi-branch admin roles.",
    },
    {
      industry: "Logistics & Distribution",
      title: "Inventory & Dispatch Dashboards",
      description:
        "Real-time stock visibility, warehouse transfers, purchase order approvals, and barcode/fleet tracking APIs.",
    },
    {
      industry: "Finance & Commerce",
      title: "Payment, Accounting & REST/GraphQL APIs",
      description:
        "Middleware synchronizing payment gateways, GST billing software, ERP ledgers, and third-party vendor webhooks.",
    },
  ],
  processTitle: "Our 6-Step Custom Software SDLC",
  process: buildSdlcProcess({
    requirement:
      "Map existing spreadsheets, manual handoffs, user roles, and external tools into a unified specification.",
    estimate:
      "Provide a transparent phase-wise budget, module breakdown, and committed delivery schedule before coding.",
    design:
      "Architect relational/NoSQL schemas, API contracts, RBAC permissions, and intuitive wireframes for daily operators.",
    development:
      "Engineer frontend portals, REST/GraphQL APIs, automated notifications, and payment/ERP connectors in weekly demos.",
    testing:
      "Execute automated integration tests, role-security checks, load testing, and User Acceptance Testing (UAT).",
    deployment:
      "Launch on production cloud servers with automated backups, documentation, team onboarding, and SLA support.",
  }),
  differentiatorsTitle: "Why Partner with Jervix for Custom Software?",
  differentiators: [
    {
      title: "Zero Vendor Lock-In",
      description:
        "Built on open, widely supported stacks (React, Node.js, PostgreSQL, MongoDB) with clean documentation and full source code access.",
    },
    {
      title: "Built for Real Operational Roles",
      description:
        "Granular role-based access control ensures admins, managers, accountants, and field staff only see what they need.",
    },
    {
      title: "Seamless API & Gateway Integrations",
      description:
        "Production-tested connectors for Razorpay, Stripe, WhatsApp Business, GST invoicing, email, and SMS providers.",
    },
    {
      title: "Modular Expansion Ready",
      description:
        "Start with your highest-priority module and cleanly add new portals or mobile companions as your business scales.",
    },
  ],
  toolsTitle: "Core Engineering & API Integration Stack",
  tools: [
    "React & TypeScript",
    "Node.js & Express",
    "PostgreSQL & MongoDB",
    "REST & GraphQL APIs",
    "Laravel & PHP",
    "Razorpay & Stripe APIs",
    "Redis & Queue Workers",
    "Docker & Cloud Hosting",
  ],
  faqs: [
    {
      question: "How is custom software priced compared to SaaS subscriptions?",
      answer:
        "Custom software is a one-time engineering investment built around your exact needs—without recurring per-seat SaaS fees as your team grows. We quote transparently by milestone after scoping your requirements.",
    },
    {
      question: "How long does custom business portal or dashboard development take?",
      answer:
        "A focused portal or internal dashboard typically delivers in 4 to 6 weeks, while multi-department ERP or CRM platforms are shipped in phased 2-week milestones.",
    },
    {
      question: "Can you integrate our existing accounting, CRM, or payment tools?",
      answer:
        "Yes. We build custom REST/GraphQL APIs and webhook bridges to connect Razorpay, Stripe, Zoho, Tally, Google Workspace, WhatsApp, and SMS systems.",
    },
    {
      question: "Do we receive 100% ownership of the source code?",
      answer:
        "Yes. Full intellectual property rights and repository access for your custom software deliverables transfer to you as per our agreement.",
    },
    {
      question: "What post-launch support and maintenance do you offer?",
      answer:
        "We provide post-launch bug fixes, security patching, server monitoring, and optional retainer/milestone plans for ongoing feature enhancements.",
    },
  ],
  relatedServices: ["web-applications", "saas-development", "ai-development"],
};

export const webApplicationsPage: ServicePageData = {
  ...serviceSummaries[2],
  seoTitle: "Web Application & React / Next.js Development Company | Jervix Technologies",
  metaDescription:
    "Web application development company in India. Jervix Technologies builds fast React, Next.js, Angular & Node.js full-stack web apps with Figma-to-code UX and Core Web Vitals.",
  heroTitle: "Web Application & Full-Stack Development by Jervix Technologies",
  heroDescription:
    "Engineer responsive, search-friendly web applications using React, Next.js, Angular, Node.js, Express.js, MongoDB, and PostgreSQL—built with pixel-perfect Figma-to-code HTML5/CSS3 and Core Web Vitals optimization.",
  whatIsTitle: "Full-Stack Web Engineering Built for Speed, SEO & Scale",
  whatIsBody: [
    "Modern digital businesses depend on fast, accessible web applications that convert visitors and support complex workflows smoothly on desktop and mobile. As a full-stack web application development company, Jervix Technologies combines React, Next.js, and Angular frontend mastery with reliable Node.js, Express.js, PostgreSQL, and MongoDB backends.",
    "Whether translating your Figma designs into semantic, pixel-perfect HTML5/CSS3/JS or engineering a high-traffic full-stack web platform, we optimize every bundle, route, and database query for Core Web Vitals and search visibility.",
  ],
  whatWeBuildTitle: "What We Build for the Modern Web",
  whatWeBuild: [
    {
      industry: "Startups & Tech Brands",
      title: "High-Converting Next.js & React Apps",
      description:
        "Server-rendered and hybrid web apps tuned for sub-second first contentful paint, SEO metadata, and clean user onboarding.",
    },
    {
      industry: "Ecommerce & Retail",
      title: "Custom Storefronts & Order Portals",
      description:
        "Fast catalog browsing, faceted filtering, instant checkout integrations, and B2B wholesale ordering web portals.",
    },
    {
      industry: "Finance & Professional Firms",
      title: "Interactive Calculators & Client Portals",
      description:
        "Data-rich dashboards, secure document uploads, audit-logged approvals, and multi-step onboarding wizards.",
    },
    {
      industry: "Education & Healthcare",
      title: "Booking, LMS & Patient Web Platforms",
      description:
        "Course portals, test modules, slot-booking calendars, and online consultation portals accessible on any browser.",
    },
    {
      industry: "Design Agencies & Enterprises",
      title: "Figma-to-Code UI Engineering",
      description:
        "Pixel-accurate, responsive HTML5/CSS3/SCSS/TypeScript components matching your exact brand tokens and WCAG accessibility.",
    },
  ],
  processTitle: "Our 6-Step Web App SDLC",
  process: buildSdlcProcess({
    requirement:
      "Review user personas, Figma/design files, SEO goals, API endpoints, and target browser/device benchmarks.",
    estimate:
      "Share a transparent milestone quote, architecture summary, and timeline before kickoff.",
    design:
      "Establish component systems, responsive breakpoints (375px to 1440px+), routing architecture, and data models.",
    development:
      "Build responsive frontend views and Node.js/Express REST APIs backed by PostgreSQL or MongoDB.",
    testing:
      "Validate Core Web Vitals (LCP, CLS, INP), cross-browser rendering, API edge cases, and WCAG contrast.",
    deployment:
      "Deploy to Vercel, AWS, or cloud VPS with SSL, CDN caching, analytics, sitemap/robots verification, and ongoing support.",
  }),
  differentiatorsTitle: "Why Businesses Choose Jervix for Web Apps",
  differentiators: [
    {
      title: "Core Web Vitals Focus",
      description:
        "Lean assets, clean SCSS/CSS architecture, lazy-loaded media, and zero layout shift keep bounce rates low.",
    },
    {
      title: "Pixel-Accurate Figma-to-Code",
      description:
        "Every spacing token, responsive breakpoint, and micro-interaction translates cleanly from design into production React/Next.js.",
    },
    {
      title: "Full-Stack Accountability",
      description:
        "One unified engineering team handles frontend UX, Node.js APIs, database indexing, and production cloud hosting.",
    },
    {
      title: "SEO-Ready Architecture",
      description:
        "Semantic HTML5 structure, canonical metadata, structured JSON-LD, and crawlable routes baked in from day one.",
    },
  ],
  toolsTitle: "Frontend, Backend & Web Performance Stack",
  tools: [
    "React & TypeScript",
    "Next.js (SSR / SSG)",
    "Angular",
    "Node.js & Express.js",
    "MongoDB & PostgreSQL",
    "Figma to HTML5 / CSS3",
    "Core Web Vitals Tuning",
    "Vercel & AWS Cloud",
  ],
  faqs: [
    {
      question: "How much does custom web application development cost?",
      answer:
        "Standard business websites and web apps range clearly by static vs dynamic complexity, custom portal features, and API integrations. Share your scope and receive an itemized quote within 24 hours.",
    },
    {
      question: "How long does it take to build a React or Next.js web application?",
      answer:
        "Focused marketing websites and MVPs typically ship in 2 to 4 weeks, while full-stack portals with user auth, dashboards, and third-party APIs usually take 4 to 8 weeks.",
    },
    {
      question: "Can you convert our existing Figma designs into clean React or HTML/CSS code?",
      answer:
        "Yes. We regularly partner with founders and design agencies to deliver pixel-perfect, responsive Figma-to-code builds with clean reusable components.",
    },
    {
      question: "Do we get full ownership of the codebase and cloud accounts?",
      answer:
        "Yes. All custom frontend and backend source code belongs to you, and we can deploy directly under your GitHub, Vercel, or AWS accounts.",
    },
    {
      question: "Do you handle hosting, updates, and Core Web Vitals maintenance?",
      answer:
        "Yes. We offer both managed annual hosting and ongoing maintenance plans covering content updates, security patches, and speed optimization.",
    },
  ],
  relatedServices: ["custom-software", "saas-development", "digital-marketing"],
};

export const mobileApplicationsPage: ServicePageData = {
  ...serviceSummaries[3],
  seoTitle: "Mobile App & Backend Development Company India | Jervix Technologies",
  metaDescription:
    "Mobile app development company in India. Jervix Technologies builds iOS & Android cross-platform apps, field-team workflows, push notifications, and scalable mobile app backends.",
  heroTitle: "Mobile App & Backend Development by Jervix Technologies",
  heroDescription:
    "Launch customer, employee, and field-team mobile apps for iOS and Android—engineered with cross-platform UX, offline-ready workflows, push notifications, and secure mobile app backend integration services.",
  whatIsTitle: "End-to-End Mobile Experiences & Reliable Backend Engineering",
  whatIsBody: [
    "A great mobile app requires far more than attractive screens—it depends on responsive navigation, smooth offline handling, timely push notifications, and rock-solid backend APIs. As a mobile app development company in India, Jervix Technologies delivers both cross-platform React Native/Flutter mobile apps and dedicated mobile app backend development services.",
    "Whether you are launching a customer marketplace app, a healthcare booking companion, or an employee field-operations tracker with offline sync, we handle architecture, API integration, App Store/Play Store builds, and ongoing maintenance under one roof.",
  ],
  whatWeBuildTitle: "Mobile Apps & Backends We Build",
  whatWeBuild: [
    {
      industry: "Startups & Consumer Brands",
      title: "Customer Booking & Service Apps",
      description:
        "Mobile apps for on-demand bookings, in-app Razorpay/Stripe payments, live order status, and push engagement.",
    },
    {
      industry: "Logistics & Field Teams",
      title: "Offline-First Field Operations Apps",
      description:
        "Geo-tagged check-ins, delivery proof uploads, and local caching that automatically sync when mobile connectivity returns.",
    },
    {
      industry: "Healthcare & Wellness",
      title: "Patient Consultation & Report Apps",
      description:
        "Appointment reminders, prescription/report downloads, and secure doctor-patient communication channels.",
    },
    {
      industry: "Education & Training",
      title: "Mobile Learning & Test Prep Apps",
      description:
        "Video/PDF lessons, timed mock quizzes, attendance tracking, and instant student/parent notifications.",
    },
    {
      industry: "Existing Apps & SaaS",
      title: "Mobile App Backend Integration Services",
      description:
        "Scalable Node.js APIs, JWT authentication, Firebase Cloud Messaging (FCM), and admin web consoles powering mobile clients.",
    },
  ],
  processTitle: "Our 6-Step Mobile Engineering Process",
  process: buildSdlcProcess({
    requirement:
      "Define iOS/Android user journeys, offline behavior, notification triggers, and backend API requirements.",
    estimate:
      "Deliver an itemized scope covering mobile screens, backend services, store publishing, and timeline.",
    design:
      "Design thumb-friendly mobile UI flows, navigation states, API schemas, and secure token/session architecture.",
    development:
      "Build cross-platform mobile screens alongside Node.js backend APIs, push notification services, and admin controls.",
    testing:
      "Test on real iOS and Android devices for battery usage, slow network resilience, offline sync, and crash-free stability.",
    deployment:
      "Prepare Play Store & App Store builds, monitor analytics/crash telemetry, and ship post-launch updates smoothly.",
  }),
  differentiatorsTitle: "Why Build Your Mobile App with Jervix?",
  differentiators: [
    {
      title: "App + Backend Under One Team",
      description:
        "Seamless coordination between mobile engineers and backend API architects prevents integration delays.",
    },
    {
      title: "Single-Codebase Cross-Platform Speed",
      description:
        "React Native and Flutter accelerate launches across iOS and Android without sacrificing native smoothness.",
    },
    {
      title: "Resilient Offline & Push Infrastructure",
      description:
        "Built-in queue synchronization, FCM/APNs push alerts, and low-bandwidth API payload optimization.",
    },
    {
      title: "Shared Web Admin Console",
      description:
        "Every mobile app ships with a clean web admin panel to manage users, push campaigns, and live metrics.",
    },
  ],
  toolsTitle: "Mobile Frameworks & Backend Integration Stack",
  tools: [
    "React Native",
    "Flutter",
    "iOS & Android Builds",
    "Node.js & Express APIs",
    "Firebase Push (FCM)",
    "Offline SQLite / Sync",
    "Razorpay / Stripe SDKs",
    "MongoDB & PostgreSQL",
  ],
  faqs: [
    {
      question: "Do you build both iOS and Android apps from one codebase?",
      answer:
        "Yes. Using React Native or Flutter allows us to deliver smooth native-feeling iOS and Android apps from a shared codebase, saving time and budget.",
    },
    {
      question: "Can Jervix build only the mobile app backend and API integrations?",
      answer:
        "Yes. We provide standalone mobile app backend development services including authentication, push notifications, database design, and REST/GraphQL APIs for your mobile team.",
    },
    {
      question: "How long does mobile app MVP development take?",
      answer:
        "A focused mobile app MVP with backend APIs and admin dashboard typically takes 5 to 8 weeks depending on integrations and approval cycles.",
    },
    {
      question: "Do you handle Google Play Store and Apple App Store deployment?",
      answer:
        "Yes. We assist with store builds, privacy declarations, asset checklists, and submission under your developer accounts.",
    },
    {
      question: "What happens if we need new mobile features after launch?",
      answer:
        "We retain full familiarity with your codebase and offer structured maintenance plans and milestone releases for OS updates and new features.",
    },
  ],
  relatedServices: ["web-applications", "saas-development", "custom-software"],
};

export const saasDevelopmentPage: ServicePageData = {
  ...serviceSummaries[4],
  seoTitle: "SaaS Product & Multi-Tenant Platform Development | Jervix Technologies",
  metaDescription:
    "Trusted SaaS development company in India. Jervix Technologies builds multi-tenant SaaS platforms, RBAC portals, subscription billing, and rapid startup MVPs—proven by JervixOne.",
  heroTitle: "SaaS Product & Multi-Tenant Platform Development by Jervix Technologies",
  heroDescription:
    "Turn your SaaS concept into a market-ready subscription product with multi-tenant architecture, role-based access control (RBAC), automated billing workflows, and user analytics—backed by the team behind JervixOne.",
  whatIsTitle: "From Startup SaaS MVP to Scalable Multi-Tenant Platform",
  whatIsBody: [
    "Building a SaaS business demands architecture that stays reliable as tenants, roles, and subscriptions multiply. As a SaaS development company and startup software partner in India, Jervix Technologies designs multi-tenant SaaS platform development built cleanly from database isolation and RBAC permissions to subscription billing and executive analytics.",
    "Unlike agencies that only talk theory, we actively engineer and operate our own flagship SaaS product, JervixOne (Workforce, Project & Organization Management Platform at one.jervix.com)—giving founders proven product engineering discipline from MVP validation to recurring-revenue scale.",
  ],
  whatWeBuildTitle: "SaaS Platforms & Modules We Build",
  whatWeBuild: [
    {
      industry: "B2B SaaS Startups",
      title: "Rapid SaaS MVPs & Tenant Onboarding",
      description:
        "Self-serve signup, organization workspaces, team invitations, and activation flows to validate paying customers fast.",
    },
    {
      industry: "Finance & Billing",
      title: "Subscription, Invoicing & Plan Controls",
      description:
        "Tiered pricing plans, trial expiration logic, Razorpay/Stripe webhooks, GST-ready invoicing, and feature entitlements.",
    },
    {
      industry: "Operations & Workforce",
      title: "RBAC Dashboards & Audit Portals",
      description:
        "Multi-role permission matrices (Super Admin, Manager, Staff, Client), activity trails, and customizable widgets (as proven in JervixOne).",
    },
    {
      industry: "Healthcare & Real Estate",
      title: "Vertical Industry SaaS Products",
      description:
        "Niche SaaS suites for clinics, coaching institutes, property brokers, or service businesses with custom domain white-labeling.",
    },
    {
      industry: "AI-Native Startups",
      title: "AI-Powered SaaS Subscriptions",
      description:
        "SaaS products embedding credit usage metering, RAG document assistants, and automated reporting workflows.",
    },
  ],
  processTitle: "Our 6-Step SaaS Product SDLC",
  process: buildSdlcProcess({
    requirement:
      "Define core tenant personas, subscription tiers, MVP must-haves vs v2 roadmap, and revenue workflows.",
    estimate:
      "Provide a transparent MVP-to-launch cost breakdown, module roadmap, and sprint timeline.",
    design:
      "Architect multi-tenant data isolation, RBAC permission schemas, onboarding UX, and analytics wireframes.",
    development:
      "Build full-stack React/Next.js frontend, Node.js SaaS APIs, subscription billing, and super-admin controls.",
    testing:
      "Audit tenant data isolation, RBAC edge cases, payment webhook retries, and responsive performance.",
    deployment:
      "Deploy on scalable cloud infrastructure with monitoring, release support, and continuous feature iteration.",
  }),
  differentiatorsTitle: "Why Founders Trust Jervix as Their SaaS Partner",
  differentiators: [
    {
      title: "Proven by Our Live Product JervixOne",
      description:
        "We build and run JervixOne in production—bringing real SaaS lessons on onboarding, permissions, and tenant management to your build.",
    },
    {
      title: "True Multi-Tenant & RBAC Discipline",
      description:
        "Organization-scoped queries, role permissions, and secure JWT/session controls prevent cross-tenant leaks from day one.",
    },
    {
      title: "Startup-Friendly MVP Phasing",
      description:
        "Launch a crisp, sellable MVP first rather than overbuilding unnecessary modules before market validation.",
    },
    {
      title: "Technology Co-Build Partnerships",
      description:
        "Open to structured long-term technology and revenue-sharing partnerships where you bring domain access and we build the tech.",
    },
  ],
  toolsTitle: "Multi-Tenant SaaS Architecture & Stack",
  tools: [
    "React & Next.js",
    "Node.js & Express",
    "MongoDB & PostgreSQL",
    "Multi-Tenant RBAC",
    "Stripe & Razorpay Billing",
    "JWT & Session Security",
    "Analytics & Audit Logs",
    "AWS / Vercel Cloud",
  ],
  faqs: [
    {
      question: "How does Jervix approach a SaaS MVP vs a full enterprise platform?",
      answer:
        "We help you scope the essential core workflow, multi-tenant onboarding, and billing needed to sign early users in 4–6 weeks, keeping the architecture modular for fast v2 feature expansion.",
    },
    {
      question: "What proof do you have of building real SaaS products?",
      answer:
        "Our flagship SaaS product, JervixOne (https://one.jervix.com), is live in production for organization, workforce, role, and project management—built on the same modern stack we use for clients.",
    },
    {
      question: "Do we retain full IP ownership of our SaaS codebase?",
      answer:
        "Yes. For client SaaS builds, 100% of custom codebase IP and product data belongs to your company under our signed agreement.",
    },
    {
      question: "Can you integrate subscription plans, trials, and GST invoicing?",
      answer:
        "Yes. We engineer plan tiers, free trials, activation keys, Razorpay/Stripe recurring payments, and automated PDF/GST invoice generation.",
    },
    {
      question: "Do you support SaaS partnerships or ongoing engineering retainers?",
      answer:
        "Yes. We support post-launch engineering retainers and also explore technology partnership models via sales@jervix.com.",
    },
  ],
  relatedServices: ["ai-development", "custom-software", "cloud-enterprise"],
};

export const cloudEnterprisePage: ServicePageData = {
  ...serviceSummaries[5],
  seoTitle: "Cloud Solutions, Enterprise Software & Dedicated Teams | Jervix Technologies",
  metaDescription:
    "Cloud and enterprise software solutions by Jervix Technologies. Cloud deployment, legacy modernization, reporting systems, IT consulting, and dedicated development teams in India.",
  heroTitle: "Cloud Solutions & Enterprise Teams by Jervix Technologies",
  heroDescription:
    "Modernize enterprise software, plan resilient cloud infrastructure, unify executive reporting systems, and extend your engineering velocity with dedicated developers and IT consulting across India and global markets.",
  whatIsTitle: "Reliable Cloud Architecture & Dedicated Engineering Capacity",
  whatIsBody: [
    "Growing organizations eventually outgrow ad-hoc hosting and disconnected spreadsheets. Jervix Technologies provides cloud and enterprise software solutions built for uptime, security, auditability, and long-term maintainability across India (New Delhi, Patna, Bengaluru, Mumbai) and international time zones.",
    "Through structured IT consulting and dedicated development teams in India, we help CTOs and founders modernize legacy systems, migrate workloads cleanly to cloud servers, and keep product roadmaps shipping week after week.",
  ],
  whatWeBuildTitle: "Enterprise & Cloud Engagements We Deliver",
  whatWeBuild: [
    {
      industry: "Mid-Market & Enterprises",
      title: "Cloud Migration & Infrastructure Setup",
      description:
        "AWS, DigitalOcean, and Vercel architecture with CI/CD pipelines, SSL, environment isolation, and automated backups.",
    },
    {
      industry: "Multi-Branch Organizations",
      title: "Legacy System Modernization",
      description:
        "Re-platforming aging PHP/desktop tools into responsive web portals, centralized databases, and clean REST APIs.",
    },
    {
      industry: "Finance & Operations",
      title: "Executive Reporting & Data Pipelines",
      description:
        "Consolidated branch performance dashboards, scheduled export reports, and role-governed data access.",
    },
    {
      industry: "Funded Startups & Agencies",
      title: "Dedicated Development Teams",
      description:
        "Focused React, Next.js, Node.js, AI, and QA engineers embedded into your daily standups and sprint cadence.",
    },
    {
      industry: "Founders & Leadership",
      title: "Technical Architecture Consulting",
      description:
        "System audits, database bottleneck tuning, security hardening reviews, and realistic multi-quarter roadmaps.",
    },
  ],
  processTitle: "Our 6-Step Enterprise & Cloud Delivery Process",
  process: buildSdlcProcess({
    requirement:
      "Assess current infrastructure, application bottlenecks, security compliance, and team velocity goals.",
    estimate:
      "Present architecture recommendations, cloud cost forecasts, and team/milestone engagement terms.",
    design:
      "Define deployment topologies, VPC/firewall boundaries, CI/CD automation, and integration blueprints.",
    development:
      "Execute infrastructure provisioning, system refactoring, API consolidation, and weekly sprint deliverables.",
    testing:
      "Verify failover backups, stress benchmarks, role-access audits, and zero-downtime release checklists.",
    deployment:
      "Cut over production workloads smoothly with monitoring alerts, runbooks, and continuous engineering support.",
  }),
  differentiatorsTitle: "Why Enterprises & Scaling Startups Work with Jervix",
  differentiators: [
    {
      title: "Pragmatic Cloud Cost Control",
      description:
        "We right-size cloud instances, caching layers, and databases so infrastructure scales smoothly without bloated bills.",
    },
    {
      title: "Transparent Daily & Sprint Reporting",
      description:
        "Structured progress updates, Git commits, and live staging previews keep leadership fully informed across time zones.",
    },
    {
      title: "Security & Access Hygiene",
      description:
        "Environment secrets isolation, HTTPS/TLS enforcement, least-privilege IAM, and encrypted automated backups.",
    },
    {
      title: "Flexible Dedicated Capacity",
      description:
        "Scale engineering capacity up for critical launches and maintain lean ongoing support afterward.",
    },
  ],
  toolsTitle: "Cloud, DevOps & Enterprise Engineering Stack",
  tools: [
    "AWS & Cloud VPS",
    "Docker & CI/CD Pipelines",
    "Nginx & SSL Security",
    "PostgreSQL & MongoDB",
    "Node.js & Microservices",
    "React & Next.js Portals",
    "Automated Backups & Logs",
    "Dedicated Sprint Teams",
  ],
  faqs: [
    {
      question: "How do dedicated development teams work with Jervix?",
      answer:
        "You get dedicated engineers aligned with your working hours, sprint board, and Git repository—managed with structured code reviews and daily progress reporting.",
    },
    {
      question: "Can you audit and optimize our existing cloud infrastructure or slow database?",
      answer:
        "Yes. We run technical architecture audits covering query indexing, caching, bundle sizes, and server sizing to improve speed and cut hosting spend.",
    },
    {
      question: "Do you handle zero-downtime migrations from legacy hosting or older frameworks?",
      answer:
        "Yes. We plan staged database exports, DNS cutovers, and rollback safety checks so live operations are never disrupted.",
    },
    {
      question: "Who owns the cloud accounts and repository assets?",
      answer:
        "Everything runs directly under your company's cloud, domain, and GitHub accounts with complete administrative ownership.",
    },
    {
      question: "Do you work with international clients outside India?",
      answer:
        "Yes. Alongside pan-India clients, we support enterprise and startup teams across the USA, UK, Europe, Australia, Singapore, and UAE.",
    },
  ],
  relatedServices: ["custom-software", "saas-development", "web-applications"],
};

export const wordpressEcommercePage: ServicePageData = {
  ...serviceSummaries[6],
  seoTitle: "WordPress, WooCommerce & Shopify Development Services | Jervix Technologies",
  metaDescription:
    "Expert WordPress development services in India. Jervix Technologies builds custom themes & plugins, ACF, Elementor, WooCommerce stores, and Shopify (Liquid) sites built for speed.",
  heroTitle: "WordPress, WooCommerce & Shopify Development by Jervix Technologies",
  heroDescription:
    "Launch editable websites and online stores engineered for fast load times and clean management—featuring custom WordPress themes and plugins, ACF, Custom Post Types, Elementor, WooCommerce, and Shopify (Liquid).",
  whatIsTitle: "Clean CMS & Ecommerce Engineering Without Bloat",
  whatIsBody: [
    "Many WordPress and Shopify sites suffer from bloated plugins, fragile layouts, and sluggish Core Web Vitals. As a WordPress development services India and WooCommerce & Shopify development company, Jervix Technologies builds maintainable themes, custom post structures, and secure ecommerce storefronts your team can edit confidently.",
    "From dynamic Advanced Custom Fields (ACF) setups and custom plugins in WordPress to bespoke Shopify Liquid collection and product templates with Indian and global payment gateways, we combine visual polish with technical speed and security hardening.",
  ],
  whatWeBuildTitle: "CMS & Ecommerce Storefronts We Build",
  whatWeBuild: [
    {
      industry: "Growing Businesses & Agencies",
      title: "Custom WordPress Themes & Elementor Builds",
      description:
        "Lightweight, mobile-first WordPress sites built cleanly from Figma using custom themes or lean Elementor templates.",
    },
    {
      industry: "Content & Real Estate Portals",
      title: "Dynamic ACF & Custom Post Types",
      description:
        "Structured listings, portfolios, directories, and case studies easily managed by non-technical staff in wp-admin.",
    },
    {
      industry: "Retail & D2C Ecommerce",
      title: "WooCommerce Stores & Gateway Integrations",
      description:
        "Complete WooCommerce catalogs with Razorpay/Stripe/UPI checkout, GST invoicing, shipping rules, and stock management.",
    },
    {
      industry: "High-Growth Brands",
      title: "Shopify Storefronts & Custom Liquid Themes",
      description:
        "Bespoke Shopify Liquid product pages, collection filters, cart drawers, and conversion-focused upsell sections.",
    },
    {
      industry: "Existing Stores & Publishers",
      title: "Speed Optimization & Security Hardening",
      description:
        "Plugin cleanup, image WebP compression, caching, malware protection, and Core Web Vitals tuning.",
    },
  ],
  processTitle: "Our 6-Step WordPress & Ecommerce SDLC",
  process: buildSdlcProcess({
    requirement:
      "Review page hierarchy, catalog size, payment/shipping gateways, ACF data needs, and editing workflows.",
    estimate:
      "Provide a transparent package or custom estimate with clear page limits, plugin scope, and hosting options.",
    design:
      "Plan responsive page templates, collection UX, product pages, and clean CMS field structures.",
    development:
      "Engineer custom WordPress themes/plugins, ACF/CPT fields, WooCommerce checkouts, or Shopify Liquid templates.",
    testing:
      "Test mobile checkout flows, payment callbacks, page speed scores, security headers, and admin usability.",
    deployment:
      "Launch on production hosting with domain/SSL setup, editor training, backups, and ongoing maintenance options.",
  }),
  differentiatorsTitle: "Why Choose Jervix for WordPress & Shopify?",
  differentiators: [
    {
      title: "No Fragile Plugin Bloat",
      description:
        "We write clean PHP/Liquid functionality and use ACF/CPT properly instead of stacking dozens of conflicting third-party plugins.",
    },
    {
      title: "Conversion-Ready Checkout & Payments",
      description:
        "Tested integrations with Razorpay, Cashfree, PhonePe, Stripe, and shipping aggregators tailored for Indian and global buyers.",
    },
    {
      title: "Security Hardening & Backups",
      description:
        "Login hardening, minimal plugin footprints, SSL setup, and scheduled backups keep stores protected.",
    },
    {
      title: "Easy Team Handover",
      description:
        "Clean WordPress and Shopify admin layouts let your team update banners, blogs, and inventory effortlessly.",
    },
  ],
  toolsTitle: "CMS & Ecommerce Stack We Specialize In",
  tools: [
    "WordPress (PHP)",
    "Advanced Custom Fields (ACF)",
    "Custom Post Types & Plugins",
    "Elementor Pro",
    "WooCommerce & GST Checkout",
    "Shopify & Liquid",
    "Core Web Vitals Speed",
    "Security Hardening & SSL",
  ],
  faqs: [
    {
      question: "Can you build a custom WordPress theme instead of using a slow pre-built template?",
      answer:
        "Yes. We offer both quick-launch theme setups for tighter budgets and fully custom WordPress themes built with ACF and clean code for maximum speed.",
    },
    {
      question: "Which is better for our store: WooCommerce or Shopify?",
      answer:
        "Shopify works wonderfully for brands wanting hosted ecommerce simplicity with Liquid customization, while WooCommerce excels if you want deep content marketing, custom plugins, or full hosting ownership. We help you choose based on your catalog and workflow.",
    },
    {
      question: "Can you integrate Indian payment gateways and GST invoices?",
      answer:
        "Yes. We integrate Razorpay, Stripe, PayU, and Cashfree alongside GST-compliant order tax breakdowns and automated order notifications.",
    },
    {
      question: "Do you speed up and fix existing slow or hacked WordPress sites?",
      answer:
        "Yes. We audit heavy themes/plugins, optimize images and database tables, harden wp-admin security, and restore clean performance.",
    },
    {
      question: "Who pays for paid themes, Shopify subscriptions, or hosting?",
      answer:
        "Third-party paid plugins, Shopify plans, domain names, and hosting are owned and paid directly under your account, or you can use our managed WordPress hosting plan.",
    },
  ],
  relatedServices: ["web-applications", "digital-marketing", "whatsapp-marketing"],
};

export const digitalMarketingPage: ServicePageData = {
  ...serviceSummaries[7],
  seoTitle: "Digital Marketing & Technical SEO Services | Jervix Technologies",
  metaDescription:
    "Data-backed digital marketing and SEO services in India by Jervix Technologies. Technical SEO, high-converting landing pages, paid search/social ads, WhatsApp & SMS growth systems.",
  heroTitle: "Digital Marketing & SEO Services by Jervix Technologies",
  heroDescription:
    "Grow qualified leads and search visibility with a connected digital marketing engine—uniting technical SEO, conversion landing pages, Google/Meta ad campaigns, WhatsApp follow-up, and Bulk SMS retention.",
  whatIsTitle: "Connected SEO, Paid Campaigns & Conversion Tracking",
  whatIsBody: [
    "Traffic without conversion wastes budget. Jervix Technologies connects technical SEO, structured service content, high-converting landing pages, paid search/social campaigns, and automated WhatsApp & Bulk SMS follow-ups into one measurable acquisition system.",
    "Because our marketing strategists work side by side with our web and SaaS engineering teams, we fix Core Web Vitals, schema markup, tracking pixels, and CRM lead routing directly—ensuring every click turns into a trackable conversation.",
  ],
  whatWeBuildTitle: "Growth Campaigns & Funnels We Build",
  whatWeBuild: [
    {
      industry: "B2B & SaaS Companies",
      title: "Technical SEO & Authority Content Systems",
      description:
        "Keyword architecture, service landing pages, structured JSON-LD schema, and Core Web Vitals optimization for organic search.",
    },
    {
      industry: "Startups & Local Businesses",
      title: "Google Search & Meta Lead Funnels",
      description:
        "Targeted ad campaigns paired with dedicated high-speed landing pages and WhatsApp click-to-chat tracking.",
    },
    {
      industry: "Ecommerce & D2C",
      title: "Shopping Ads & Retargeting Loops",
      description:
        "Product feed optimization, catalog retargeting, and automated cart-recovery messaging across channels.",
    },
    {
      industry: "Healthcare & Education",
      title: "City-Level Local SEO & Admission Campaigns",
      description:
        "Local search presence across Delhi NCR, Patna, and tier-1/2 Indian hubs driving phone calls and enquiry bookings.",
    },
    {
      industry: "Sales & Retention Teams",
      title: "Omnichannel Follow-Up Automation",
      description:
        "Integrating paid lead forms directly with CRM pipelines, WhatsApp marketing sequences, and Bulk SMS alerts.",
    },
  ],
  processTitle: "Our 6-Step Growth & SEO Process",
  process: buildSdlcProcess({
    requirement:
      "Audit search rankings, competitor positioning, existing funnel drop-offs, and target unit economics.",
    estimate:
      "Outline keyword priorities, campaign channels, deliverables, and transparent monthly/project pricing.",
    design:
      "Plan landing page wireframes, messaging angles, schema markup, and conversion tracking events.",
    development:
      "Publish optimized service pages, launch ad campaigns, and wire CRM/WhatsApp/SMS lead alerts.",
    testing:
      "Verify GA4, Tag Manager, conversion pixel accuracy, and early A/B landing page CTR performance.",
    deployment:
      "Scale winning keywords and ad sets with monthly reporting, technical SEO upkeep, and continuous ROI tuning.",
  }),
  differentiatorsTitle: "Why Choose Jervix for Digital Marketing & SEO?",
  differentiators: [
    {
      title: "Engineers + Marketers Together",
      description:
        "We fix technical SEO issues, page speed, and JSON-LD schema directly in code—no agency-to-developer bottlenecks.",
    },
    {
      title: "Unified Web, WhatsApp & SMS Funnels",
      description:
        "Capture enquiries on your web app or WordPress site and nurture them automatically via WhatsApp and Bulk SMS.",
    },
    {
      title: "Transparent Attribution & Reporting",
      description:
        "Clear tracking of search impressions, qualified leads, cost per enquiry, and conversion rates—never vanity impressions.",
    },
    {
      title: "Built for Indian & Global Search",
      description:
        "Campaigns structured for pan-India city intent as well as global SaaS and enterprise buyer keywords.",
    },
  ],
  toolsTitle: "SEO, Analytics & Campaign Execution Stack",
  tools: [
    "Technical SEO & JSON-LD",
    "Google Search Console & GA4",
    "Google & Meta Ads",
    "Conversion Landing Pages",
    "WhatsApp Lead Automation",
    "Bulk SMS Campaigns",
    "Web & WordPress Optimization",
    "CRM Funnel Tracking",
  ],
  faqs: [
    {
      question: "How is digital marketing or SEO priced at Jervix?",
      answer:
        "We offer both one-time technical SEO & landing-page setup packages and structured monthly growth retainers tailored to your industry and competition.",
    },
    {
      question: "How long does it take to see results from SEO vs paid campaigns?",
      answer:
        "Google and Meta paid campaigns generate measurable traffic and leads within days of launch, while technical and content SEO typically compound over 8 to 16 weeks.",
    },
    {
      question: "Can you integrate our ad leads directly with WhatsApp and Bulk SMS follow-ups?",
      answer:
        "Yes. We connect landing pages and ad forms directly to automated WhatsApp and SMS sequences so every prospect gets an instant response.",
    },
    {
      question: "Do you build or redesign our website/landing pages as part of growth campaigns?",
      answer:
        "Yes. Our web development and WordPress teams build dedicated high-converting landing pages optimized for both speed and Quality Score.",
    },
    {
      question: "Do we keep ownership of all ad accounts, analytics, and content?",
      answer:
        "Yes. Your Google Analytics, Search Console, ad accounts, and published content remain 100% under your ownership.",
    },
  ],
  relatedServices: ["web-applications", "whatsapp-marketing", "bulk-sms-marketing"],
};

export const whatsappMarketingPage: ServicePageData = {
  ...serviceSummaries[8],
  seoTitle: "WhatsApp Marketing & Automation Services India | Jervix Technologies",
  metaDescription:
    "WhatsApp marketing services in India by Jervix Technologies. Run compliant WhatsApp campaigns, automated lead nurturing flows, CRM webhook integrations, and sales follow-ups.",
  heroTitle: "WhatsApp Marketing & Automation by Jervix Technologies",
  heroDescription:
    "Convert leads faster where your customers already reply—with compliant WhatsApp Business campaigns, automated lead nurturing flows, CRM/website WhatsApp integration, customer alerts, and sales follow-ups.",
  whatIsTitle: "Automated WhatsApp Conversations That Close Leads Faster",
  whatIsBody: [
    "In India and across global markets, WhatsApp achieves far higher open and reply rates than cold email. As a provider of WhatsApp marketing services India, Jervix Technologies helps businesses build structured, opt-in WhatsApp communication systems that educate leads, send timely transactional alerts, and route warm prospects straight to sales.",
    "Our WhatsApp business automation & lead follow-up systems connect seamlessly with your website forms, CRM, WooCommerce/Shopify stores, and AI assistants—so customers receive instant acknowledgements, brochures, booking confirmations, and reminders without manual copy-pasting.",
  ],
  whatWeBuildTitle: "WhatsApp Workflows & Campaigns We Build",
  whatWeBuild: [
    {
      industry: "Startups & Service Firms",
      title: "Website-to-WhatsApp Lead Nurturing",
      description:
        "Instant automated greetings, brochure delivery, and timed follow-up sequences triggered the second a prospect submits a form.",
    },
    {
      industry: "Ecommerce & Retail",
      title: "Order Alerts & Cart Recovery Flows",
      description:
        "Order confirmations, dispatch tracking updates, COD verification prompts, and friendly abandoned-cart nudges.",
    },
    {
      industry: "Education & Coaching",
      title: "Admission Drip & Webinar Reminders",
      description:
        "Automated fee reminders, demo class links, syllabus PDFs, and segmented broadcast updates for prospective students.",
    },
    {
      industry: "Healthcare & Clinics",
      title: "Appointment & Report Notifications",
      description:
        "Slot booking confirmations, pre-visit reminders, and automated lab report availability notifications.",
    },
    {
      industry: "Real Estate & Sales Teams",
      title: "CRM Bi-Directional WhatsApp Sync",
      description:
        "Log every WhatsApp conversation against CRM lead records, assign sales reps, and trigger status alerts automatically.",
    },
  ],
  processTitle: "Our 6-Step WhatsApp Automation Process",
  process: buildSdlcProcess({
    requirement:
      "Map opt-in touchpoints, target audience segments, template compliance needs, and CRM/website triggers.",
    estimate:
      "Provide transparent setup pricing plus clear API/conversation credit pass-through guidance.",
    design:
      "Draft approved WhatsApp message templates, conversation decision trees, and opt-out controls.",
    development:
      "Configure official WhatsApp Business API templates, webhook listeners, AI bot handoffs, and CRM connectors.",
    testing:
      "Test webhook triggers, variable substitution, opt-in handling, and multi-device delivery before launch.",
    deployment:
      "Launch live workflows with analytics dashboards tracking delivery, reads, replies, and ongoing flow tuning.",
  }),
  differentiatorsTitle: "Why Implement WhatsApp Automation with Jervix?",
  differentiators: [
    {
      title: "Opt-In & Compliance Discipline",
      description:
        "Structured around approved templates, explicit customer opt-ins, and frequency guardrails to protect your sender reputation.",
    },
    {
      title: "Connected to Your Software & CRM",
      description:
        "Because we build custom software and APIs too, WhatsApp integrates cleanly with your existing website, database, or JervixOne.",
    },
    {
      title: "AI Bot + Human Sales Handoff",
      description:
        "Combine automated FAQ replies with seamless escalation to your sales or support team when a lead is ready to buy.",
    },
    {
      title: "Segmented Campaigns, Zero Spam",
      description:
        "Group contacts by service interest, purchase stage, or city so every message feels relevant and helpful.",
    },
  ],
  toolsTitle: "WhatsApp API, Webhook & Automation Stack",
  tools: [
    "WhatsApp Business API",
    "CRM & Form Webhooks",
    "AI Assistant Routing",
    "Node.js API Connectors",
    "WooCommerce / Shopify Sync",
    "Template & Segmentation Flows",
    "Broadcast & Drip Logic",
    "Conversion Analytics",
  ],
  faqs: [
    {
      question: "How is WhatsApp marketing & automation priced?",
      answer:
        "We charge a clear one-time setup fee for templates, webhook integrations, and automation flows (or monthly support if managed). Official WhatsApp conversation/messaging credits are billed transparently at provider rates.",
    },
    {
      question: "Can you integrate WhatsApp automation with our existing website or CRM?",
      answer:
        "Yes. Whether your site uses React, Next.js, WordPress, WooCommerce, Shopify, or a custom backend, we wire automated WhatsApp triggers directly via API webhooks.",
    },
    {
      question: "How quickly can our automated WhatsApp follow-up system go live?",
      answer:
        "Basic form-to-WhatsApp workflows and template setups typically launch in 1 to 2 weeks following business verification and template approval.",
    },
    {
      question: "Is automated WhatsApp outreach compliant and safe from number blocking?",
      answer:
        "Yes—when built correctly on official business channels with opt-in consent, clear utility/marketing templates, and clean opt-out handling, which we enforce on every build.",
    },
    {
      question: "Can we upgrade later to add an AI chatbot on the same WhatsApp number?",
      answer:
        "Yes. We can connect our RAG AI assistants to the same workflow so common product or pricing questions are answered automatically 24/7.",
    },
  ],
  relatedServices: ["ai-development", "bulk-sms-marketing", "digital-marketing"],
};

export const bulkSmsMarketingPage: ServicePageData = {
  ...serviceSummaries[9],
  seoTitle: "Bulk SMS Marketing & Transactional Alert Services | Jervix Technologies",
  metaDescription:
    "Reliable bulk SMS marketing services in India by Jervix Technologies. Launch DLT-compliant promotional & transactional SMS campaigns, OTP APIs, and instant customer alerts.",
  heroTitle: "Bulk SMS & Transactional Alert Services by Jervix Technologies",
  heroDescription:
    "Deliver instant OTPs, time-critical transaction alerts, and segmented promotional SMS campaigns across India—with reliable SMS API integration, DLT template readiness, and delivery reporting.",
  whatIsTitle: "Instant Reach Across Every Mobile Device—No Internet Required",
  whatIsBody: [
    "When messages are time-critical—such as login OTPs, payment confirmations, appointment reminders, or flash sale alerts—SMS remains the fastest, most universal channel. As a provider of bulk SMS marketing services India, Jervix Technologies implements both promotional campaign workflows and high-reliability transactional and promotional SMS service APIs.",
    "We help businesses handle DLT registration guidance, clean template approvals, audience segmentation, and direct backend integration so alerts fire automatically from your web app, ecommerce store, or ERP.",
  ],
  whatWeBuildTitle: "SMS Campaigns & Alert Integrations We Build",
  whatWeBuild: [
    {
      industry: "Web Apps & SaaS",
      title: "OTP Verification & Security Alerts",
      description:
        "Sub-second login OTPs, password resets, and security notification APIs integrated into Node.js, Laravel, or mobile backends.",
    },
    {
      industry: "Ecommerce & Finance",
      title: "Order, Payment & EMI Notifications",
      description:
        "Automated transactional SMS updates for invoice generation, payment receipts, due reminders, and shipping milestones.",
    },
    {
      industry: "Retail & Local Businesses",
      title: "Segmented Promotional SMS Campaigns",
      description:
        "Targeted festival offers, store launches, and coupon campaigns segmented by customer history or city.",
    },
    {
      industry: "Healthcare & Education",
      title: "Appointment, Exam & Fee Alerts",
      description:
        "Reliable schedule reminders, fee deadlines, and urgent broadcast updates reaching parents and patients immediately.",
    },
    {
      industry: "Logistics & Field Services",
      title: "Dispatch & Delivery Confirmation SMS",
      description:
        "Automated delivery PINs and arrival notifications triggered straight from driver or warehouse portals.",
    },
  ],
  processTitle: "Our 6-Step SMS Campaign & Integration Process",
  process: buildSdlcProcess({
    requirement:
      "Clarify transactional vs promotional volume, OTP latency needs, sender IDs, and backend triggers.",
    estimate:
      "Provide clear integration pricing alongside transparent SMS credit pass-through rates.",
    design:
      "Structure DLT-compliant templates, variable placeholders, and audience list segmentation rules.",
    development:
      "Integrate SMS gateway APIs into your application/CMS or configure segmented campaign scheduling.",
    testing:
      "Validate DLT template matching, delivery receipts (DLR), retry handling, and opt-out behavior.",
    deployment:
      "Go live with real-time delivery status monitoring, credit alerts, and ongoing campaign optimization.",
  }),
  differentiatorsTitle: "Why Integrate & Run Bulk SMS with Jervix?",
  differentiators: [
    {
      title: "Full DLT Compliance Support",
      description:
        "Guidance on entity registration, header/sender ID setup, and template formatting so messages do not get blocked by carriers.",
    },
    {
      title: "Direct Code & API Integration",
      description:
        "Unlike standalone SMS resellers, our engineers wire SMS APIs cleanly into your apps, WooCommerce, or custom portals.",
    },
    {
      title: "Promotional + Transactional Routes",
      description:
        "Proper separation of instant OTP/transactional routes from scheduled promotional outreach.",
    },
    {
      title: "Clear Delivery Reporting",
      description:
        "Track delivered, failed, and DND-filtered counts across every batch and automated workflow.",
    },
  ],
  toolsTitle: "SMS Gateways, APIs & Campaign Stack",
  tools: [
    "DLT Entity & Template Setup",
    "Transactional & OTP APIs",
    "Promotional SMS Routes",
    "Node.js & Webhook Triggers",
    "Delivery Receipt (DLR) Logs",
    "Audience List Segmentation",
    "WooCommerce & CRM Sync",
    "Digital Marketing Integration",
  ],
  faqs: [
    {
      question: "What is the difference between transactional and promotional SMS?",
      answer:
        "Transactional SMS (like OTPs, booking confirmations, and payment alerts) delivers 24/7 including to DND numbers via dedicated utility routes, while promotional SMS is used for marketing offers with time-window and DND compliance.",
    },
    {
      question: "Can Jervix integrate OTP and alert SMS into our app or website?",
      answer:
        "Yes. We integrate SMS gateway APIs directly into React/Node.js apps, mobile backends, WordPress/WooCommerce, and custom CRMs.",
    },
    {
      question: "How does pricing work for Bulk SMS and API setup?",
      answer:
        "API integration and campaign setup are scoped clearly upfront, while SMS credit bundles are priced transparently based on monthly message volume.",
    },
    {
      question: "Do you help with DLT registration and template approval in India?",
      answer:
        "Yes. We guide you through Indian telecom DLT entity setup, sender ID requests, and template formatting so approvals go through smoothly.",
    },
    {
      question: "Can we combine Bulk SMS with WhatsApp and Digital Marketing campaigns?",
      answer:
        "Yes. Many clients pair Bulk SMS alerts with WhatsApp follow-ups and Google/Meta ad funnels for maximum reach across urban and tier-2/3 audiences.",
    },
  ],
  relatedServices: ["whatsapp-marketing", "digital-marketing", "custom-software"],
};

export const servicePages: Record<string, ServicePageData> = {
  "ai-development": aiDevelopmentPage,
  "custom-software": customSoftwarePage,
  "web-applications": webApplicationsPage,
  "mobile-applications": mobileApplicationsPage,
  "saas-development": saasDevelopmentPage,
  "cloud-enterprise": cloudEnterprisePage,
  "wordpress-ecommerce": wordpressEcommercePage,
  "digital-marketing": digitalMarketingPage,
  "whatsapp-marketing": whatsappMarketingPage,
  "bulk-sms-marketing": bulkSmsMarketingPage,
};
