import { siteUrl } from "../../data/services";

export type LegalSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type LegalDocumentConfig = {
  slug: string;
  kicker: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  seoTitle: string;
  seoDescription: string;
  sections: LegalSection[];
};

export const privacyPolicyConfig: LegalDocumentConfig = {
  slug: "privacy-policy",
  kicker: "Legal · Privacy",
  title: "Privacy Policy",
  subtitle:
    "How Jervix Technologies collects, uses, protects, and handles information shared through www.jervix.com and direct business enquiries.",
  lastUpdated: "December 15, 2026",
  seoTitle: "Privacy Policy | Jervix Technologies",
  seoDescription:
    "Read the Privacy Policy of Jervix Technologies explaining how we collect, use, store, and protect contact and project enquiry data.",
  sections: [
    {
      id: "scope",
      heading: "1. Who We Are & Scope",
      paragraphs: [
        "Jervix Technologies ('Jervix', 'we', 'our', or 'us') is an MSME-registered software engineering, AI automation, and digital solutions company operating across India.",
        `This Privacy Policy explains how we handle personal and business information collected through ${siteUrl}, our product and consultation forms, downloadable contact cards, and direct communications via email or WhatsApp.`,
      ],
    },
    {
      id: "information-collected",
      heading: "2. Information We Collect",
      paragraphs: [
        "We collect information that you voluntarily provide when requesting a quote, booking a technical scoping call, applying for an opening or internship, or contacting us directly:",
      ],
      bullets: [
        "Contact and business details such as your full name, organization or company name, work email address, and phone or WhatsApp number.",
        "Project and product enquiry details including selected services, project brief, team size, and preferred timeline.",
        "Career and internship application details such as role preference, current status, skills, portfolio links, and optional messages.",
        "Basic technical data automatically processed by web servers and browsers (such as IP address, browser type, referring page, and essential session tokens for authorized portal logins).",
      ],
    },
    {
      id: "how-we-use",
      heading: "3. How We Use Your Information",
      paragraphs: [
        "We use collected information strictly for legitimate business communication, service delivery, and security:",
      ],
      bullets: [
        "Reviewing project requirements and responding with consultation plans, timelines, and written quotations.",
        "Communicating regarding active software, website, AI automation, or JervixOne engagements.",
        "Evaluating job or internship applications submitted through our Careers workflows.",
        "Maintaining platform security, preventing automated abuse, and fulfilling statutory tax or GST invoicing obligations in India.",
      ],
    },
    {
      id: "sharing-storage",
      heading: "4. Data Sharing & Third-Party Services",
      paragraphs: [
        "We do not sell, rent, or trade your personal or business contact data to third-party brokers or marketing lists.",
        "Information may be processed by trusted infrastructure and communication providers strictly to operate our website and respond to your requests—for example, cloud hosting providers, transactional email services, or WhatsApp when you choose to message us directly.",
      ],
    },
    {
      id: "cookies-storage",
      heading: "5. Cookies & Browser Storage",
      paragraphs: [
        "We keep browser storage minimal. Public informational pages operate without invasive third-party advertising trackers. Essential browser storage and authentication cookies are used solely to maintain authorized administrator sessions and reliable site functionality.",
        "You may clear or restrict browser cookies and local storage at any time through your browser settings.",
      ],
    },
    {
      id: "security-retention",
      heading: "6. Data Security & Retention",
      paragraphs: [
        "We apply reasonable administrative and technical safeguards—including HTTPS encryption in transit, role-restricted access controls, and hashed credentials—to protect enquiry records against unauthorized access or disclosure.",
        "We retain enquiry and client records only for as long as necessary to fulfill your request, manage an active client relationship, or satisfy applicable legal, GST, and accounting requirements under Indian law.",
      ],
    },
    {
      id: "your-rights",
      heading: "7. Your Rights & Privacy Contact",
      paragraphs: [
        "In accordance with applicable Indian data protection standards (including the Digital Personal Data Protection Act, 2023), you may request access to, correction of, or deletion of personal contact information you have submitted to us.",
        "To submit a privacy or data request, email info@jervix.com with the subject line 'Privacy Request' or call +91 9507693321.",
      ],
    },
  ],
};

export const termsConfig: LegalDocumentConfig = {
  slug: "terms-and-conditions",
  kicker: "Legal · Terms",
  title: "Terms & Conditions",
  subtitle:
    "Terms governing the use of www.jervix.com and general engagement principles for Jervix Technologies services.",
  lastUpdated: "December 15, 2026",
  seoTitle: "Terms & Conditions | Jervix Technologies",
  seoDescription:
    "Review the Terms and Conditions for using the Jervix Technologies website and engaging our software, web, SaaS, and AI engineering services.",
  sections: [
    {
      id: "acceptance",
      heading: "1. Acceptance of Terms",
      paragraphs: [
        `By accessing or using ${siteUrl} (the 'Website'), you agree to comply with these Terms & Conditions and all applicable laws. If you do not agree with any part of these terms, please refrain from using the Website.`,
      ],
    },
    {
      id: "quotes-scope",
      heading: "2. Consultations, Scope & Written Quotations",
      paragraphs: [
        "Information, sample packages, and service descriptions displayed on this Website are provided for clarity and initial planning. Every client project—whether Ready Theme, Client Reference Design, Custom/Dynamic build, SaaS platform, Mobile App, or AI Automation—is governed by the finalized written quotation, Statement of Work (SOW), or service contract mutually approved before development begins.",
      ],
      bullets: [
        "Package deliverables (such as page counts, static vs dynamic modules, or admin panels) follow the features stated in your approved quotation.",
        "Requests outside the agreed scope—such as custom layout changes inside a Ready Theme package, additional integrations, or new workflows—are scoped and estimated separately.",
      ],
    },
    {
      id: "pricing-gst",
      heading: "3. Pricing, GST & Third-Party Costs",
      paragraphs: [
        "All service fees quoted by Jervix Technologies exclude 18% GST unless explicitly marked otherwise. Valid GST tax invoices are issued for billed engagements.",
      ],
      bullets: [
        "Advance and milestone payment schedules are documented clearly in your written quotation prior to project kickoff.",
        "Domain registration, third-party hosting, cloud storage, paid third-party themes/plugins, payment gateway charges, and SMS/WhatsApp API usage fees are billed separately unless stated in an explicit hosting agreement.",
        "Managed Jervix hosting plans require timely annual renewal to keep deployed websites or databases active.",
      ],
    },
    {
      id: "client-responsibilities",
      heading: "4. Client Inputs & Approvals",
      paragraphs: [
        "Timely project delivery depends on collaborative milestones. Clients are responsible for providing accurate business details, text content, brand assets, and timely milestone feedback, as well as ensuring they hold proper usage rights for any logos, photos, or copy supplied to Jervix.",
      ],
    },
    {
      id: "intellectual-property",
      heading: "5. Intellectual Property Rights",
      paragraphs: [
        "All Website branding, original copy, graphics, JervixOne software, and proprietary internal tooling belong to Jervix Technologies.",
        "For custom client deliverables, ownership and usage rights of project-specific source code and assets transfer in accordance with the signed project agreement upon receipt of full agreed payment, while Jervix retains rights to pre-existing open-source libraries, reusable base utilities, and non-confidential engineering methods.",
      ],
    },
    {
      id: "confidentiality",
      heading: "6. Confidentiality",
      paragraphs: [
        "We treat product ideas, internal workflows, commercial briefs, and credentials shared during consultations or active engagements as strictly confidential and never share proprietary client materials with competing third parties.",
      ],
    },
    {
      id: "liability",
      heading: "7. Disclaimers & Limitation of Liability",
      paragraphs: [
        "While we follow structured SDLC testing and quality checks before launch, Jervix Technologies is not liable for indirect or consequential damages, third-party cloud/API outages, domain registrar interruptions, or unauthorized changes made by third parties after handover.",
      ],
    },
    {
      id: "governing-law",
      heading: "8. Governing Law & Contact",
      paragraphs: [
        "These Terms & Conditions are governed by and construed in accordance with the applicable laws of India.",
        "For questions regarding commercial terms or partnerships, write to sales@jervix.com or info@jervix.com.",
      ],
    },
  ],
};

export type HelpCategory = "all" | "quotes" | "delivery" | "billing" | "support";

export type HelpFaqItem = {
  category: Exclude<HelpCategory, "all">;
  question: string;
  answer: string;
};

export const helpCategories: Array<{ id: HelpCategory; label: string }> = [
  { id: "all", label: "All Topics" },
  { id: "quotes", label: "Quotes & Scoping" },
  { id: "delivery", label: "Process & Delivery" },
  { id: "billing", label: "Billing & Hosting" },
  { id: "support", label: "Support & Partnerships" },
];

export const helpFaqs: HelpFaqItem[] = [
  {
    category: "quotes",
    question: "How do I get a clear project plan and quotation?",
    answer:
      "Click 'Get Quote' in the header, visit our Connect page, or message us directly on WhatsApp (+91 9507693321). Share your goals and preferred service, and we provide a structured plan, timeline, and transparent quotation within 24 hours.",
  },
  {
    category: "quotes",
    question: "What is the difference between Ready Theme, Client Reference, and Custom builds?",
    answer:
      "Ready Theme launches quickly using a curated Jervix framework tailored with your copy and branding. Client Reference Design builds a bespoke layout inspired by an approved sample or brand direction. Custom & Dynamic engineering covers editable CMS websites, e-commerce, ERP workflows, SaaS platforms, and custom codebases.",
  },
  {
    category: "delivery",
    question: "How does Jervix structure software and website delivery?",
    answer:
      "Every engagement follows a 6-step Software Development Lifecycle: Requirement analysis, Planning & design, Development with working demos, Cross-device testing, Deployment with domain/SSL, and Ongoing maintenance & support.",
  },
  {
    category: "delivery",
    question: "Do you work with startups and businesses across different cities in India?",
    answer:
      "Yes. We collaborate remotely with startups, founders, and growing businesses across Bengaluru, Delhi NCR, Mumbai, Hyderabad, Pune, Chennai, Kolkata, and pan-India.",
  },
  {
    category: "billing",
    question: "Is GST applied and do you provide proper GST invoices?",
    answer:
      "Yes. Jervix Technologies is an MSME-registered company. 18% GST applies to packages and services, and a compliant GST tax invoice is issued for every payment milestone.",
  },
  {
    category: "billing",
    question: "Who pays for domain, cloud hosting, and third-party APIs?",
    answer:
      "You can either pay your domain and hosting provider directly for full account ownership, or opt for Jervix managed annual hosting (starting from Rs. 1,499/year + GST for static sites and Rs. 2,999/year + GST for dynamic database apps). Third-party APIs such as WhatsApp Business or SMS credits are billed separately.",
  },
  {
    category: "support",
    question: "What happens if I need page updates or new features after launch?",
    answer:
      "We stay available after launch for content updates, bug fixes, feature extensions, and scaling. Post-delivery page updates are clearly priced per package tier, or scoped into a monthly/milestone support plan.",
  },
  {
    category: "support",
    question: "How can companies explore a technology or revenue-sharing partnership?",
    answer:
      "Write to sales@jervix.com with the subject 'Partnership enquiry' or reach us via our Connect page. We collaborate on partnerships where we build and operate the technology while partners bring market access or domain expertise.",
  },
];
