import { Link } from "react-router-dom";
import SeoHead from "../../components/SEO/SeoHead";
import { buildOrganizationSchema, LOGO_URL, SITE_URL } from "../../data/seoBrand";
import { serviceOgImage, serviceSummaries, siteUrl } from "../../data/services";
import ServiceCard from "./ServiceCard";
import "./Services.scss";

const servicesPageTitle =
  "Software, AI, Web, Mobile & SaaS Services | Jervix Technologies";
const servicesPageDescription =
  "Explore Jervix Technologies services across AI & RAG development, custom software, React/Next.js web apps, mobile apps, SaaS platforms, cloud, WordPress/Shopify, and digital marketing.";

const whyJervixItems = [
  {
    title: "Structured 6-step SDLC delivery",
    description:
      "Every project moves from Requirement Analysis and written Estimate Approval to Design, Development, QA, and Ongoing Support.",
  },
  {
    title: "Engineering and growth connected",
    description:
      "Your website, SaaS product, AI assistant, SEO architecture, WhatsApp automation, and Bulk SMS alerts work as one unified system.",
  },
  {
    title: "Proven by JervixOne in production",
    description:
      "We operate our own workforce and organization SaaS product, JervixOne, bringing real product engineering standards to every client build.",
  },
  {
    title: "Startup-friendly & pan-India delivery",
    description:
      "Headquartered in New Delhi with a branch in Patna, we partner cleanly with startups and enterprises across India and globally.",
  },
];

export default function ServicesPage() {
  const catalog = serviceSummaries.map((item) => ({
    name: item.title,
    description: item.description,
    url: `${SITE_URL}/services/${item.slug}`,
  }));

  return (
    <main className="services-page">
      <SeoHead
        title={servicesPageTitle}
        description={servicesPageDescription}
        canonicalUrl={`${siteUrl}/services`}
        ogImage={`${siteUrl}${serviceOgImage}`}
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Jervix Technologies Services",
            description: servicesPageDescription,
            url: `${siteUrl}/services`,
            publisher: {
              "@type": "Organization",
              name: "Jervix Technologies",
              url: `${SITE_URL}/`,
              logo: LOGO_URL,
            },
          },
          buildOrganizationSchema(catalog, `${SITE_URL}/services`),
        ]}
      />

      <section className="services-page__hero">
        <div className="services-page__hero-backdrop" aria-hidden="true">
          <img
            src="/assets/jervix-services-hero.jpg"
            alt=""
            width={1344}
            height={756}
            loading="eager"
            decoding="async"
          />
          <span className="services-page__hero-scrim" />
        </div>

        <div className="services-page__hero-inner">
          <div className="services-page__hero-content">
            <span className="services-page__pill">
              <span className="services-page__pill-dot" aria-hidden="true" />
              Technology &amp; AI Capabilities
            </span>
            <h1>
              Engineering &amp; Growth Services <span>Built to Scale</span>
            </h1>
            <p>
              Explore 10 specialized engineering and digital growth services designed for startups,
              MSMEs, and enterprises across New Delhi, Patna, pan-India, and global teams.
            </p>
            <div className="services-page__hero-actions">
              <a href="#services-grid-title" className="service-detail__button service-detail__button--primary">
                Explore Services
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
                href="#demo"
                className="service-detail__button service-detail__button--secondary"
                data-request-demo
              >
                Get a Free Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="services-page__grid-section" aria-labelledby="services-grid-title">
        <div className="services-page__section-head">
          <span className="services-page__eyebrow">What We Do</span>
          <h2 id="services-grid-title">
            Services Built Around <span>Your Next Growth Step</span>
          </h2>
          <p>
            Choose a dedicated engineering service or combine AI, web, SaaS, cloud, and marketing
            automation into one milestone-driven execution plan.
          </p>
        </div>
        <div className="services-page__grid-wrap">
          {serviceSummaries.map((service, index) => (
            <ServiceCard service={service} index={index} key={service.slug} />
          ))}
          <a
            href="#demo"
            className="services-page__bundle-card"
            data-request-demo
          >
            <div className="services-page__bundle-copy">
              <span className="services-page__bundle-kicker">Integrated Delivery</span>
              <h3>Need AI, Software &amp; Growth Together?</h3>
              <p>
                Not sure which service to start with? Get a milestone-based technical roadmap,
                architecture recommendation, and clear project estimate tailored to your goals.
              </p>
            </div>
            <div className="services-page__bundle-action">
              <span>Book Free Consultation</span>
              <span className="services-page__bundle-arrow" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          </a>
        </div>
      </section>

      <section className="services-page__why" aria-labelledby="why-jervix-services">
        <div className="services-page__why-copy">
          <span className="services-page__eyebrow">Why Jervix</span>
          <h2 id="why-jervix-services">
            Why Choose Jervix Technologies <span>for Your Services?</span>
          </h2>
          <p>
            Jervix Technologies combines software engineering, applied AI, product design, technical
            SEO, and campaign automation into one dependable team—with transparent pricing and full
            code ownership.
          </p>
          <div className="services-page__why-actions">
            <a href="#demo" className="service-detail__button service-detail__button--primary" data-request-demo>
              Get a Free Quote
            </a>
            <Link to="/solutions" className="service-detail__button service-detail__button--secondary">
              Explore Solutions
            </Link>
          </div>
        </div>
        <div className="services-page__why-grid">
          {whyJervixItems.map((item) => (
            <article className="services-page__why-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
