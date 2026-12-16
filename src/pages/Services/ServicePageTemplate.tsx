import { useState } from "react";
import { Link } from "react-router-dom";
import EditorialText from "../../components/EditorialHeading/EditorialText";
import SeoHead from "../../components/SEO/SeoHead";
import {
  AREA_SERVED,
  BRAND_NAME,
  EMAIL_SALES,
  LOGO_URL,
  PHONE_DISPLAY,
  SITE_URL,
  WHATSAPP_URL,
} from "../../data/seoBrand";
import {
  serviceSummaries,
  siteUrl,
  type ServicePageData,
} from "../../data/services";
import "./Services.scss";

type ServicePageTemplateProps = {
  service: ServicePageData;
};

type VisualPair = {
  proof: string;
  proofAlt: string;
  proofBadge: string;
};

const processIcons = [
  "/assets/workflow-icons/discovery-color.svg",
  "/assets/workflow-icons/strategy-color.svg",
  "/assets/generated-icons/strategy.svg",
  "/assets/workflow-icons/build-color.svg",
  "/assets/generated-icons/ai.svg",
  "/assets/workflow-icons/launch-color.svg",
];

const processPhaseLabels = [
  "Phase 01 · Scope Discovery",
  "Phase 02 · Fixed Proposal",
  "Phase 03 · UI & System Spec",
  "Phase 04 · Sprint Engineering",
  "Phase 05 · Automated QA",
  "Phase 06 · Live Handover",
];

const processGateOutcomes = [
  "Approved Requirement Brief & Success Metrics",
  "Fixed Cost Breakdown & Milestone Schedule",
  "Signed Architecture, DB Schema & UI Flows",
  "Working Staging Build with Weekly Reviews",
  "QA Sign-Off, Security & Performance Audit",
  "Production Launch, Docs & Ongoing Support",
];

const whyIcons = [
  "/assets/jervix-icon/structure-icon.png",
  "/assets/jervix-icon/transparency-icon.png",
  "/assets/jervix-icon/role-management-icon.png",
  "/assets/jervix-icon/reporting-icon.png",
  "/assets/jervix-icon/activity-logs-icon.png",
  "/assets/jervix-icon/task-management-icon.png",
];

const visualsBySlug: Record<string, VisualPair> = {
  "ai-development": {
    proof: "/assets/jervix-execution-delivery.png",
    proofAlt: "Jervix engineering team reviewing system diagrams and architecture wireframes",
    proofBadge: "Grounded RAG & Production AI",
  },
  "custom-software": {
    proof: "/assets/jervix-one-implementation.png",
    proofAlt: "Live multi-device enterprise portal running across desktop, tablet, and mobile",
    proofBadge: "Custom CRM, ERP & API Workflows",
  },
  "web-applications": {
    proof: "/assets/jervix-execution-delivery.png",
    proofAlt: "Team planning web architecture screens and component design",
    proofBadge: "React, Next.js & Node.js Stack",
  },
  "mobile-applications": {
    proof: "/assets/jervix-execution-delivery.png",
    proofAlt: "Engineering team reviewing mobile API architecture and analytics",
    proofBadge: "iOS, Android & Real-Time Sync",
  },
  "saas-development": {
    proof: "/assets/jervix-execution-delivery.png",
    proofAlt: "Product team reviewing multi-tenant sprint milestones and database schemas",
    proofBadge: "Proven with Live SaaS, JervixOne",
  },
  "cloud-enterprise": {
    proof: "/assets/jervix-contact-email-section.png",
    proofAlt: "Cloud engineer configuring enterprise deployments and infrastructure",
    proofBadge: "Reliable Cloud & Dedicated Teams",
  },
  "wordpress-ecommerce": {
    proof: "/assets/jervix-contact-email-section.png",
    proofAlt: "Developer optimizing WordPress, WooCommerce, and Shopify store performance",
    proofBadge: "Fast, High-Converting Commerce",
  },
  "digital-marketing": {
    proof: "/assets/jervix-one-implementation.png",
    proofAlt: "Connected analytics dashboard tracking traffic, leads, and conversions",
    proofBadge: "Technical SEO & Lead Funnels",
  },
  "whatsapp-marketing": {
    proof: "/assets/jervix-home-culture-trust-hero.png",
    proofAlt: "Growth and engineering team testing automated customer response flows",
    proofBadge: "Compliant WhatsApp Automation",
  },
  "bulk-sms-marketing": {
    proof: "/assets/jervix-contact-email-section.png",
    proofAlt: "Engineer configuring DLT-compliant SMS templates and OTP alert APIs",
    proofBadge: "DLT-Compliant OTP & Bulk SMS",
  },
};

const defaultVisualPair: VisualPair = {
  proof: "/assets/jervix-home-culture-trust-hero.png",
  proofAlt: "Engineering delivery team reviewing sprint outcomes",
  proofBadge: "Structured 6-Step SDLC Delivery",
};

function getToolIcon(tool: string) {
  const normalizedTool = tool.toLowerCase();

  if (
    normalizedTool.includes("ai") ||
    normalizedTool.includes("openai") ||
    normalizedTool.includes("rag") ||
    normalizedTool.includes("llm") ||
    normalizedTool.includes("vector")
  ) {
    return "/assets/mega-icons/ai-color.svg";
  }

  if (
    normalizedTool.includes("mobile") ||
    normalizedTool.includes("react native") ||
    normalizedTool.includes("flutter") ||
    normalizedTool.includes("ios") ||
    normalizedTool.includes("firebase")
  ) {
    return "/assets/mega-icons/mobile-color.svg";
  }

  if (
    normalizedTool.includes("marketing") ||
    normalizedTool.includes("seo") ||
    normalizedTool.includes("ads") ||
    normalizedTool.includes("sms") ||
    normalizedTool.includes("whatsapp")
  ) {
    return "/assets/mega-icons/marketing-color.svg";
  }

  if (
    normalizedTool.includes("saas") ||
    normalizedTool.includes("cloud") ||
    normalizedTool.includes("aws") ||
    normalizedTool.includes("docker") ||
    normalizedTool.includes("api")
  ) {
    return "/assets/mega-icons/saas-color.svg";
  }

  return "/assets/mega-icons/web-color.svg";
}

function getToolRoleNote(tool: string, serviceTitle: string) {
  const normalized = tool.toLowerCase();
  if (normalized.includes("rag") || normalized.includes("vector") || normalized.includes("pinecone") || normalized.includes("pgvector")) {
    return "Handles semantic indexing, chunk retrieval, and grounded citation lookup over private company knowledge.";
  }
  if (normalized.includes("openai") || normalized.includes("claude") || normalized.includes("llm") || normalized.includes("python")) {
    return "Powers structured reasoning, agent tool execution, evaluation guardrails, and prompt workflows.";
  }
  if (normalized.includes("react") || normalized.includes("next") || normalized.includes("angular")) {
    return "Delivers responsive, accessible user interfaces with fast route transitions and clean state management.";
  }
  if (normalized.includes("node") || normalized.includes("express") || normalized.includes("api") || normalized.includes("fastapi")) {
    return "Provides typed REST/GraphQL endpoints, role-based security middleware, and reliable third-party webhooks.";
  }
  if (normalized.includes("mongo") || normalized.includes("postgres") || normalized.includes("redis") || normalized.includes("sql")) {
    return "Stores transactional records, audit logs, and indexed queries built for clean scale and backup integrity.";
  }
  if (normalized.includes("aws") || normalized.includes("docker") || normalized.includes("cloud")) {
    return "Automates repeatable deployments, health monitoring, SSL security, and zero-downtime release rollouts.";
  }
  return `Configured and integrated cleanly as part of our ${serviceTitle.toLowerCase()} engineering stack.`;
}

function buildServiceSchema(service: ServicePageData, canonicalUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    provider: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: BRAND_NAME,
      alternateName: "Jervix",
      url: `${SITE_URL}/`,
      logo: LOGO_URL,
      telephone: PHONE_DISPLAY,
      email: EMAIL_SALES,
    },
    areaServed: AREA_SERVED,
    serviceType: service.title,
    url: canonicalUrl,
  };
}

function buildFaqSchema(service: ServicePageData) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

function buildBreadcrumbSchema(service: ServicePageData, canonicalUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${siteUrl}/services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: canonicalUrl,
      },
    ],
  };
}

export default function ServicePageTemplate({ service }: ServicePageTemplateProps) {
  const [activeBuildIndex, setActiveBuildIndex] = useState(0);
  const [activeToolIndex, setActiveToolIndex] = useState(0);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const canonicalUrl = `${siteUrl}/services/${service.slug}`;
  const whatsappHref = `${WHATSAPP_URL}?text=${encodeURIComponent(
    `Hi Jervix Technologies, I would like to discuss ${service.title}.`
  )}`;
  const relatedServices = service.relatedServices
    .map((slug) => serviceSummaries.find((item) => item.slug === slug))
    .filter((item) => item !== undefined);

  const visuals = visualsBySlug[service.slug] ?? defaultVisualPair;
  const activeDeliverable = service.whatWeBuild[activeBuildIndex] ?? service.whatWeBuild[0];
  const activeTool = service.tools[activeToolIndex] ?? service.tools[0];
  const activeStep = service.process[activeStepIndex] ?? service.process[0];
  const pairedTools = service.tools.slice(0, 4);
  const progressWidth =
    service.process.length > 1
      ? `${(activeStepIndex / (service.process.length - 1)) * 100}%`
      : "100%";

  return (
    <main className="service-detail">
      <SeoHead
        title={service.seoTitle}
        description={service.metaDescription}
        canonicalUrl={canonicalUrl}
        ogImage={`${siteUrl}${service.heroImage}`}
        schema={[
          buildServiceSchema(service, canonicalUrl),
          buildFaqSchema(service),
          buildBreadcrumbSchema(service, canonicalUrl),
        ]}
      />

      {/* 1. Editorial Breadcrumb Hero */}
      <section className="service-detail__hero">
        <div className="service-detail__hero-backdrop" aria-hidden="true">
          <img
            src={service.heroImage}
            alt=""
            width={1344}
            height={756}
            loading="eager"
            decoding="async"
            style={
              service.heroImagePosition
                ? { objectPosition: service.heroImagePosition }
                : undefined
            }
          />
          <span className="service-detail__hero-scrim" />
        </div>

        <div className="service-detail__hero-inner">
          <div className="service-detail__hero-content">
            <div className="service-detail__hero-meta">
              <nav className="service-detail__breadcrumbs" aria-label="Breadcrumb">
                <Link to="/">Home</Link>
                <Link to="/services">Services</Link>
                <span>{service.shortTitle}</span>
              </nav>

              <span className="service-detail__badge">
                <span className="service-detail__badge-dot" aria-hidden="true" />
                {service.keyword}
              </span>
            </div>
            <h1>
              <EditorialText
                text={service.heroTitle}
                accentSuffix="by Jervix Technologies"
                tailWords={3}
              />
            </h1>
            <p>{service.heroDescription}</p>
            <div className="service-detail__actions">
              <a
                href="#demo"
                className="service-detail__button service-detail__button--primary"
                data-request-demo
              >
                Get a Free Quote
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="service-detail__button service-detail__button--secondary"
              >
                WhatsApp {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Section Index Bar */}
      <nav className="service-detail__jump-bar" aria-label="Page sections">
        <div className="service-detail__container service-detail__jump-inner">
          <span className="service-detail__jump-label">On this page</span>
          <div className="service-detail__jump-links">
            <a href="#service-overview">Overview</a>
            <a href="#what-we-build">What We Build</a>
            <a href="#tech-stack">Tech Stack</a>
            <a href="#service-process">6-Step SDLC</a>
            <a href="#why-jervix">Why Jervix</a>
            <a href="#service-faq">FAQ</a>
          </div>
        </div>
      </nav>

      {/* 2. Centered Editorial Overview Section (No Image) */}
      <section className="service-detail__overview" id="service-overview">
        <div className="service-detail__container">
          <div className="service-detail__overview-shell">
            <div className="service-detail__overview-head">
              <span className="service-detail__eyebrow">Service Overview</span>
              <h2>
                <EditorialText text={service.whatIsTitle} tailWords={3} />
              </h2>
              <span className="service-detail__overview-rule" aria-hidden="true" />
            </div>

            <div
              className={`service-detail__overview-columns${
                service.whatIsBody.length === 1 ? " is-single" : ""
              }`}
            >
              {service.whatIsBody.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="service-detail__overview-strip">
              <div>
                <strong>6-Step SDLC</strong>
                <span>Milestone-driven engineering</span>
              </div>
              <div>
                <strong>24h Scoping</strong>
                <span>Clear scope &amp; written quote</span>
              </div>
              <div>
                <strong>100% Ownership</strong>
                <span>Full code &amp; IP handover</span>
              </div>
              <div>
                <strong>{service.shortTitle} Focus</strong>
                <span>{visuals.proofBadge}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive What We Build Workbench */}
      <section className="service-detail__build" id="what-we-build">
        <div className="service-detail__container">
          <div className="service-detail__section-head service-detail__section-head--left">
            <span className="service-detail__eyebrow">Interactive Deliverables Explorer</span>
            <h2>
              <EditorialText text={service.whatWeBuildTitle} tailWords={3} />
            </h2>
            <p>
              Select any capability below to inspect how we architect workflows, industry edge cases,
              and production handoffs.
            </p>
          </div>

          <div className="service-detail__workbench">
            <div className="service-detail__build-nav" role="tablist" aria-label={service.whatWeBuildTitle}>
              {service.whatWeBuild.map((deliverable, index) => {
                const isActive = index === activeBuildIndex;
                return (
                  <button
                    key={deliverable.title}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`service-detail__build-tab${isActive ? " is-active" : ""}`}
                    onClick={() => setActiveBuildIndex(index)}
                  >
                    <span className="service-detail__build-num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="service-detail__build-text">
                      {deliverable.industry && (
                        <small>{deliverable.industry}</small>
                      )}
                      <strong>{deliverable.title}</strong>
                    </span>
                    <span className="service-detail__build-chevron" aria-hidden="true">→</span>
                  </button>
                );
              })}
            </div>

            {activeDeliverable && (
              <div className="service-detail__build-stage" role="tabpanel">
                <div className="service-detail__stage-top">
                  <div className="service-detail__stage-badges">
                    <span className="service-detail__stage-pill">
                      Deliverable {String(activeBuildIndex + 1).padStart(2, "0")} of{" "}
                      {String(service.whatWeBuild.length).padStart(2, "0")}
                    </span>
                    {activeDeliverable.industry && (
                      <span className="service-detail__stage-industry">
                        {activeDeliverable.industry}
                      </span>
                    )}
                  </div>
                  <span className="service-detail__stage-icon">
                    <img
                      src={whyIcons[activeBuildIndex % whyIcons.length]}
                      alt=""
                      width={34}
                      height={34}
                    />
                  </span>
                </div>

                <h3>{activeDeliverable.title}</h3>
                <p>{activeDeliverable.description}</p>

                <div className="service-detail__stage-stack">
                  <span>Typical Stack Pairing</span>
                  <div>
                    {pairedTools.map((tool) => (
                      <em key={tool}>{tool}</em>
                    ))}
                  </div>
                </div>

                <div className="service-detail__stage-foot">
                  <a
                    href="#demo"
                    className="service-detail__stage-cta"
                    data-request-demo
                  >
                    Discuss {activeDeliverable.title} →
                  </a>
                  <div className="service-detail__stage-pager">
                    <button
                      type="button"
                      aria-label="Previous deliverable"
                      onClick={() =>
                        setActiveBuildIndex((prev) =>
                          prev === 0 ? service.whatWeBuild.length - 1 : prev - 1
                        )
                      }
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      aria-label="Next deliverable"
                      onClick={() =>
                        setActiveBuildIndex((prev) =>
                          (prev + 1) % service.whatWeBuild.length
                        )
                      }
                    >
                      →
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Interactive Tech Stack Inspector */}
      <section className="service-detail__stack" id="tech-stack">
        <div className="service-detail__container service-detail__stack-grid">
          <div className="service-detail__stack-copy">
            <span className="service-detail__eyebrow">Tech Stack &amp; Architecture</span>
            <h2>
              <EditorialText text={service.toolsTitle} tailWords={3} />
            </h2>
            <p>
              Click any technology in our stack to inspect the engineering role it serves inside your
              architecture.
            </p>

            {activeTool && (
              <div className="service-detail__tool-spotlight">
                <div className="service-detail__tool-spotlight-head">
                  <span className="service-detail__tool-icon">
                    <img src={getToolIcon(activeTool)} alt="" width={24} height={24} />
                  </span>
                  <strong>{activeTool}</strong>
                </div>
                <p>{getToolRoleNote(activeTool, service.shortTitle)}</p>
              </div>
            )}
          </div>

          <div className="service-detail__tools-wrap">
            <ul className="service-detail__tools">
              {service.tools.map((tool, index) => {
                const isSelected = index === activeToolIndex;
                return (
                  <li key={tool}>
                    <button
                      type="button"
                      className={`service-detail__tool-btn${isSelected ? " is-active" : ""}`}
                      onClick={() => setActiveToolIndex(index)}
                      aria-pressed={isSelected}
                    >
                      <span className="service-detail__tool-icon">
                        <img src={getToolIcon(tool)} alt="" width={22} height={22} />
                      </span>
                      <span>{tool}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="service-detail__tools-note">
              Clean documentation, modular repositories, and zero vendor lock-in on handover.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Unique Alternating Horizontal SDLC Milestone Axis */}
      <section className="service-detail__section--process" id="service-process">
        <div className="service-detail__container">
          <div className="service-detail__sdlc-top">
            <div className="service-detail__section-head service-detail__section-head--left">
              <span className="service-detail__eyebrow">Our 6-Step SDLC Process</span>
              <h2>
                <EditorialText text={service.processTitle} tailWords={3} />
              </h2>
              <p>
                Structured weekly milestones from scope discovery to live production support—click
                any milestone node along the delivery path to inspect its quality gate.
              </p>
            </div>

            <div className="service-detail__sdlc-controls">
              <button
                type="button"
                aria-label="Previous SDLC stage"
                onClick={() =>
                  setActiveStepIndex((prev) =>
                    prev === 0 ? service.process.length - 1 : prev - 1
                  )
                }
              >
                ← Prev
              </button>
              <span>
                Phase {String(activeStepIndex + 1).padStart(2, "0")} /{" "}
                {String(service.process.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                aria-label="Next SDLC stage"
                onClick={() =>
                  setActiveStepIndex((prev) => (prev + 1) % service.process.length)
                }
              >
                Next →
              </button>
            </div>
          </div>

          <div className="service-detail__axis-wrap">
            <div className="service-detail__axis-line" aria-hidden="true">
              <span style={{ width: progressWidth }} />
            </div>

            <div className="service-detail__axis-grid" role="tablist" aria-label="SDLC phases">
              {service.process.map((step, index) => {
                const isActive = index === activeStepIndex;
                const isDone = index < activeStepIndex;
                const isTop = index % 2 === 0;
                return (
                  <button
                    key={step.title}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`service-detail__axis-item ${
                      isTop ? "is-top" : "is-bottom"
                    }${isActive ? " is-active" : ""}${isDone ? " is-done" : ""}`}
                    style={{ gridColumn: index + 1 }}
                    onClick={() => setActiveStepIndex(index)}
                  >
                    <span className="service-detail__axis-pin" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="service-detail__axis-content">
                      <div className="service-detail__axis-head">
                        <span className="service-detail__axis-icon">
                          <img
                            src={processIcons[index % processIcons.length]}
                            alt=""
                            width={22}
                            height={22}
                          />
                        </span>
                        <small>{processPhaseLabels[index % processPhaseLabels.length]}</small>
                      </div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {activeStep && (
            <div className="service-detail__axis-gate-bar">
              <div className="service-detail__axis-gate-left">
                <span className="service-detail__axis-gate-dot" aria-hidden="true" />
                <div>
                  <small>
                    Stage {String(activeStepIndex + 1).padStart(2, "0")} Quality Gate ·{" "}
                    {activeStep.title}
                  </small>
                  <strong>
                    {processGateOutcomes[activeStepIndex % processGateOutcomes.length]}
                  </strong>
                </div>
              </div>
              <a
                href="#demo"
                className="service-detail__button service-detail__button--primary"
                data-request-demo
              >
                Start Discovery Call →
              </a>
            </div>
          )}
        </div>
      </section>

      {/* 6. Editorial Differentiators + Real Engineering Proof Split */}
      <section className="service-detail__why" id="why-jervix">
        <div className="service-detail__container service-detail__why-grid">
          <div className="service-detail__why-lead">
            <span className="service-detail__eyebrow">Why Jervix Technologies</span>
            <h2>
              <EditorialText text={service.differentiatorsTitle} tailWords={3} />
            </h2>
            <p>
              Every project runs through clear engineering accountability—no black boxes, no surprise
              scope shifts, and no broken handovers.
            </p>
            <div className="service-detail__why-photo">
              <img
                src={visuals.proof}
                alt={visuals.proofAlt}
                width={1344}
                height={756}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div className="service-detail__why-list">
            {service.differentiators.map((item, index) => (
              <article className="service-detail__why-row" key={item.title}>
                <div className="service-detail__why-row-head">
                  <span className="service-detail__why-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="service-detail__info-icon">
                    <img src={whyIcons[index % whyIcons.length]} alt="" width={28} height={28} />
                  </span>
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Interactive FAQ Accordion */}
      <section className="service-detail__faq-section" id="service-faq">
        <div className="service-detail__container service-detail__faq-layout">
          <div className="service-detail__faq-aside">
            <span className="service-detail__eyebrow">FAQ</span>
            <h2>
              {service.shortTitle} <span>Questions</span>
            </h2>
            <p>
              Clear answers on project scoping, timelines, code ownership, and post-launch support.
            </p>
            <a
              href="#demo"
              className="service-detail__button service-detail__button--primary"
              data-request-demo
            >
              Ask About Your Project
            </a>
          </div>

          <div className="service-detail__faqs">
            {service.faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <article
                  className={`service-detail__faq-item${isOpen ? " is-open" : ""}`}
                  key={faq.question}
                >
                  <button
                    type="button"
                    className="service-detail__faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  >
                    <span className="service-detail__faq-num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="service-detail__faq-q">{faq.question}</span>
                    <span className="service-detail__faq-toggle" aria-hidden="true" />
                  </button>
                  {isOpen && (
                    <div className="service-detail__faq-body">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Related Services + Navy Closing CTA */}
      <section className="service-detail__links-section">
        <div className="service-detail__container">
          <div className="service-detail__links-head">
            <div>
              <span className="service-detail__eyebrow">Explore More</span>
              <h2>
                Related Jervix Technologies <span>Services</span>
              </h2>
            </div>
            <Link to="/services" className="service-detail__all-link">
              View all 10 services →
            </Link>
          </div>

          <div className="service-detail__related">
            {relatedServices.map((item) => (
              <Link to={`/services/${item.slug}`} className="service-detail__related-card" key={item.slug}>
                <span className="service-detail__related-icon">
                  <img src={item.icon} alt="" width={26} height={26} />
                </span>
                <div>
                  <strong>{item.title}</strong>
                  <span>Explore service →</span>
                </div>
              </Link>
            ))}
            <Link to="/connect" className="service-detail__related-card service-detail__related-card--connect">
              <span className="service-detail__related-icon">
                <img src="/assets/mega-icons/saas-color.svg" alt="" width={26} height={26} />
              </span>
              <div>
                <strong>Quick Connect &amp; JervixOne</strong>
                <span>Explore platform &amp; instant contact →</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="service-detail__cta-wrap">
        <div className="service-detail__cta">
          <div>
            <span className="service-detail__eyebrow">Start the Conversation</span>
            <h2>
              Plan your {service.shortTitle} roadmap with{" "}
              <span>Jervix Technologies.</span>
            </h2>
            <p>
              Share your requirements, target launch timeline, or technical challenge. Receive a
              structured plan and transparent estimate within 24 hours.
            </p>
          </div>
          <div className="service-detail__actions">
            <a
              href="#demo"
              className="service-detail__button service-detail__button--gold"
              data-request-demo
            >
              Get a Free Quote →
            </a>
            <Link
              to="/connect"
              className="service-detail__button service-detail__button--outline-light"
            >
              Connect Directly
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
