import { Link } from "react-router-dom";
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
  serviceOgImage,
  serviceSummaries,
  siteUrl,
  type ServicePageData,
} from "../../data/services";
import "./Services.scss";

type ServicePageTemplateProps = {
  service: ServicePageData;
};

const processIcons = [
  "/assets/workflow-icons/discovery-color.svg",
  "/assets/workflow-icons/strategy-color.svg",
  "/assets/generated-icons/strategy.svg",
  "/assets/workflow-icons/build-color.svg",
  "/assets/generated-icons/ai.svg",
  "/assets/workflow-icons/launch-color.svg",
];

const whyIcons = [
  "/assets/jervix-icon/structure-icon.png",
  "/assets/jervix-icon/transparency-icon.png",
  "/assets/jervix-icon/role-management-icon.png",
  "/assets/jervix-icon/reporting-icon.png",
  "/assets/jervix-icon/activity-logs-icon.png",
  "/assets/jervix-icon/task-management-icon.png",
];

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
  const canonicalUrl = `${siteUrl}/services/${service.slug}`;
  const whatsappHref = `${WHATSAPP_URL}?text=${encodeURIComponent(
    `Hi Jervix Technologies, I would like to discuss ${service.title}.`
  )}`;
  const relatedServices = service.relatedServices
    .map((slug) => serviceSummaries.find((item) => item.slug === slug))
    .filter((item) => item !== undefined);

  return (
    <main className="service-detail">
      <SeoHead
        title={service.seoTitle}
        description={service.metaDescription}
        canonicalUrl={canonicalUrl}
        ogImage={`${siteUrl}${serviceOgImage}`}
        schema={[
          buildServiceSchema(service, canonicalUrl),
          buildFaqSchema(service),
          buildBreadcrumbSchema(service, canonicalUrl),
        ]}
      />

      <section className="service-detail__hero">
        <div className="service-detail__hero-backdrop" aria-hidden="true">
          <img
            src="/assets/jervix-services-hero.jpg"
            alt=""
            width={1344}
            height={756}
            loading="eager"
            decoding="async"
          />
          <span className="service-detail__hero-scrim" />
        </div>

        <div className="service-detail__hero-inner">
          <div className="service-detail__hero-content">
            <nav className="service-detail__breadcrumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <Link to="/services">Services</Link>
              <span>{service.shortTitle}</span>
            </nav>

            <span className="service-detail__badge">
              <span className="service-detail__badge-dot" aria-hidden="true" />
              {service.keyword}
            </span>
            <h1>{service.heroTitle}</h1>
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

      <section className="service-detail__section service-detail__section--intro">
        <div className="service-detail__section-copy">
          <span className="service-detail__eyebrow">Service Overview</span>
          <h2>{service.whatIsTitle}</h2>
        </div>
        <article className="service-detail__article">
          {service.whatIsBody.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </article>
      </section>

      <section className="service-detail__section service-detail__section--why">
        <div className="service-detail__section-head">
          <span className="service-detail__eyebrow">What We Build</span>
          <h2>{service.whatWeBuildTitle}</h2>
        </div>
        <div className="service-detail__grid">
          {service.whatWeBuild.map((deliverable, index) => (
            <article className="service-detail__info-card" key={deliverable.title}>
              <span className="service-detail__info-icon">
                <img src={whyIcons[index % whyIcons.length]} alt="" />
              </span>
              {deliverable.industry && (
                <span className="service-detail__industry">{deliverable.industry}</span>
              )}
              <h3>{deliverable.title}</h3>
              <p>{deliverable.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="service-detail__section service-detail__section--tools">
        <div className="service-detail__section-copy">
          <span className="service-detail__eyebrow">Tech Stack &amp; Architecture</span>
          <h2>{service.toolsTitle}</h2>
          <p>
            We choose tools around your product goals, performance targets, team handover needs,
            and long-term maintainability.
          </p>
        </div>
        <ul className="service-detail__tools">
          {service.tools.map((tool) => (
            <li key={tool}>
              <span className="service-detail__tool-icon">
                <img src={getToolIcon(tool)} alt="" />
              </span>
              <span>{tool}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="service-detail__section service-detail__section--process" id="service-process">
        <div className="service-detail__section-head">
          <span className="service-detail__eyebrow">Our 6-Step SDLC Process</span>
          <h2>{service.processTitle}</h2>
        </div>
        <div className="service-detail__steps">
          {service.process.map((step, index) => (
            <article className="service-detail__step" key={step.title}>
              <div className="service-detail__step-top">
                <span className="service-detail__step-icon">
                  <img src={processIcons[index % processIcons.length]} alt="" />
                </span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="service-detail__section service-detail__section--why">
        <div className="service-detail__section-head">
          <span className="service-detail__eyebrow">Why Jervix Technologies</span>
          <h2>{service.differentiatorsTitle}</h2>
        </div>
        <div className="service-detail__grid">
          {service.differentiators.map((item, index) => (
            <article className="service-detail__info-card" key={item.title}>
              <span className="service-detail__info-icon">
                <img src={whyIcons[index % whyIcons.length]} alt="" />
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="service-detail__section service-detail__section--faq">
        <div className="service-detail__section-head">
          <span className="service-detail__eyebrow">FAQ</span>
          <h2>{service.shortTitle} Questions</h2>
        </div>
        <div className="service-detail__faqs">
          {service.faqs.map((faq) => (
            <details className="service-detail__faq" key={faq.question}>
              <summary>
                <span>{faq.question}</span>
                <span className="service-detail__faq-toggle" aria-hidden="true" />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="service-detail__section service-detail__section--links">
        <div>
          <span className="service-detail__eyebrow">Explore More</span>
          <h2>Related Jervix Technologies Services</h2>
        </div>
        <div className="service-detail__related">
          <Link to="/services">All Jervix Services</Link>
          {relatedServices.map((item) => (
            <Link to={`/services/${item.slug}`} key={item.slug}>
              {item.title}
            </Link>
          ))}
          <Link to="/connect">Quick Connect &amp; JervixOne</Link>
        </div>
      </section>

      <section className="service-detail__cta">
        <div>
          <span className="service-detail__eyebrow">Start the Conversation</span>
          <h2>Plan your {service.shortTitle.toLowerCase()} roadmap with Jervix Technologies.</h2>
          <p>
            Share your requirements, target launch timeline, or technical challenge. Receive a
            structured plan and transparent estimate within 24 hours.
          </p>
        </div>
        <div className="service-detail__actions">
          <a
            href="#demo"
            className="service-detail__button service-detail__button--primary"
            data-request-demo
          >
            Get a Free Quote
          </a>
          <Link
            to="/connect"
            className="service-detail__button service-detail__button--secondary"
          >
            Connect Directly
          </Link>
        </div>
      </section>
    </main>
  );
}
