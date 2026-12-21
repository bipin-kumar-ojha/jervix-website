import { Link } from "react-router-dom";
import SeoHead from "../../components/SEO/SeoHead";
import { BRAND_NAME, SITE_URL } from "../../data/seoBrand";
import { siteUrl } from "../../data/services";
import "../Solutions/SolutionsPage.scss";

const eyebrow = "Product Suite · Email Campaign Studio";
const title = "Jervix Email Campaign";
const titleHighlight = "Promotional & Lead Outreach Studio";
const description =
  "Launch targeted promotional campaigns, parse CSV contact lists or website leads, author responsive HTML templates with live Desktop & Mobile preview, and track delivery logs in one clean workspace.";
const seoTitle =
  "Email Campaign Studio | Bulk Promotional Email & Lead Outreach Platform | Jervix Technologies";
const seoDescription =
  "Jervix Email Campaign Studio helps growing teams segment website leads and CSV contacts, personalize HTML templates with merge tags, send inbox checks, and monitor delivery status.";
const heroBackdrop = "/assets/jervix-email-campaign-hero.jpg";

const stats = [
  { value: "CSV + CRM", label: "Unified audience import & filtering" },
  { value: "Desktop / Mobile", label: "Live sandboxed HTML preview" },
  { value: "Real-Time", label: "Recipient delivery & failure logs" },
];

const pillars = [
  {
    icon: "/assets/jervix-icon/structure-icon.png",
    title: "Lead & CSV audience selection",
    description:
      "Select captured website leads directly from your database or import external CSV lists with name, email, and business columns in one click.",
  },
  {
    icon: "/assets/jervix-icon/task-management-icon.png",
    title: "HTML template studio & merge tags",
    description:
      "Write or paste responsive HTML templates, insert dynamic {{name}} and {{business_name}} merge tags, and verify rendering across desktop and mobile frames.",
  },
  {
    icon: "/assets/jervix-icon/reporting-icon.png",
    title: "Test dispatches & delivery logs",
    description:
      "Run single-inbox test checks before launch, protect batches with a pre-flight review modal, and inspect recipient-level sent or failed status.",
  },
];

const capabilities = [
  {
    icon: "/assets/mega-icons/marketing-color.svg",
    title: "Inbox-First HTML Architecture",
    description:
      "Built for clean, table-safe HTML layouts that render consistently across Gmail, Apple Mail, and Outlook without clipped containers.",
  },
  {
    icon: "/assets/workflow-icons/build-color.svg",
    title: "Reusable Promotional Template Library",
    description:
      "Save high-converting campaign layouts, reuse year-end and product-launch offers, and load templates directly into your composer.",
  },
  {
    icon: "/assets/jervix-icon/activity-logs-icon.png",
    title: "Recipient-Level Audit Reports",
    description:
      "Click any launched campaign in history to review exact sent, queued, or failed counts alongside SMTP relay diagnostic notes.",
  },
  {
    icon: "/assets/workflow-icons/launch-color.svg",
    title: "Self-Hosted & API-Ready Integration",
    description:
      "Deploy inside your own Express/Node.js + MongoDB stack or connect directly with existing website lead capture pipelines.",
  },
];

export default function EmailCampaignProductPage() {
  const pageUrl = `${siteUrl}/products/email-campaign`;
  const pageOgImage = `${siteUrl}${heroBackdrop}`;

  return (
    <main className="sol">
      <SeoHead
        title={seoTitle}
        description={seoDescription}
        canonicalUrl={pageUrl}
        ogImage={pageOgImage}
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Jervix Email Campaign Studio",
            url: pageUrl,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            description: seoDescription,
            publisher: {
              "@type": "Organization",
              name: BRAND_NAME,
              url: `${SITE_URL}/`,
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: seoTitle,
            description: seoDescription,
            url: pageUrl,
          },
        ]}
      />

      {/* HERO */}
      <section className="sol-hero">
        <div className="sol-hero__backdrop" aria-hidden="true">
          <img
            src={heroBackdrop}
            alt=""
            width={1344}
            height={756}
            loading="eager"
            decoding="async"
          />
          <span className="sol-hero__scrim" />
        </div>

        <div className="sol-hero__inner">
          <div className="sol-hero__content">
            <span className="sol-pill">
              <span className="sol-pill__dot" aria-hidden="true" />
              {eyebrow}
            </span>
            <h1>
              {title}: <span>{titleHighlight}</span>
            </h1>
            <p>{description}</p>

            <div className="sol-hero__actions">
              <a
                href="#demo"
                className="sol-btn sol-btn--primary"
                data-product-enquiry="true"
              >
                Request Product Demo
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" />
                </svg>
              </a>
              <Link to="/solutions" className="sol-btn sol-btn--ghost">
                Explore JervixOne
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO + STATS */}
      <section className="sol-intro">
        <div className="sol-shell">
          <div className="sol-intro__head">
            <span className="sol-eyebrow">{eyebrow}</span>
            <h2>
              Engineered for teams that want <span>clean outreach without bloated SaaS fees.</span>
            </h2>
            <p>
              Jervix Email Campaign Studio brings recipient segmentation, CSV validation, live split-screen HTML editing, pre-launch test emails, and delivery reporting into one lightweight console connected directly to your leads backend.
            </p>
          </div>
          <div className="sol-intro__stats">
            {stats.map((stat, i) => (
              <div className="sol-intro__stat" key={stat.label}>
                <span className="sol-intro__stat-index">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <strong>{stat.value}</strong>
                <span className="sol-intro__stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PILLAR CARDS */}
      <section className="sol-pillars">
        <div className="sol-shell">
          <div className="sol-section-head">
            <span className="sol-eyebrow">Workflow Architecture</span>
            <h2>
              Three streamlined stages, <span>complete campaign control.</span>
            </h2>
          </div>
          <div className="sol-pillars__grid">
            {pillars.map((card, i) => (
              <article className="sol-pillar" key={card.title}>
                <span className="sol-pillar__num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="sol-pillar__icon">
                  <img src={card.icon} alt="" />
                </span>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CAPABILITIES — dark centerpiece */}
      <section className="sol-caps">
        <div className="sol-shell">
          <div className="sol-section-head sol-section-head--light">
            <span className="sol-eyebrow sol-eyebrow--light">
              Core Capabilities
            </span>
            <h2>
              Everything marketing and sales teams need to <span>ship personalized campaigns reliably.</span>
            </h2>
            <p>
              Eliminate external mailing list lock-in by running branded promotional sequences and founder outreach straight from your own infrastructure.
            </p>
          </div>
          <div className="sol-caps__grid">
            {capabilities.map((feature, i) => (
              <article className="sol-cap" key={feature.title}>
                <div className="sol-cap__top">
                  <span className="sol-cap__icon">
                    <img src={feature.icon} alt="" />
                  </span>
                  <span className="sol-cap__num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SPOTLIGHT */}
      <section className="sol-spotlight">
        <div className="sol-shell sol-spotlight__grid">
          <div className="sol-spotlight__visual">
            <div className="sol-spotlight__frame">
              <img
                src="/assets/jervix-homepage-edition.jpg"
                alt="Jervix Email Campaign studio interface and bespoke digital design preview"
              />
            </div>
          </div>
          <div className="sol-spotlight__copy">
            <span className="sol-eyebrow">Built for Production Teams</span>
            <h2>
              Turn leads and CSV lists into <span>measurable conversations.</span>
            </h2>
            <p>
              We deploy Jervix Email Campaign Studio either as part of your JervixOne business suite or as a dedicated white-label campaign module wired to your existing CRM, SMTP relay, and website forms.
            </p>
            <a
              href="#demo"
              className="sol-btn sol-btn--primary"
              data-product-enquiry="true"
            >
              Enquire About Email Campaign
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sol-cta">
        <div className="sol-shell">
          <div className="sol-cta__inner">
            <div>
              <span className="sol-eyebrow">Next Step</span>
              <h2>
                Deploy Jervix Email Campaign Studio <span>for your business.</span>
              </h2>
              <p>
                Talk to our team about licensing, custom SMTP integration, or pairing Email Campaign Studio with JervixOne.
              </p>
            </div>
            <div className="sol-cta__actions">
              <a
                href="#demo"
                className="sol-btn sol-btn--primary"
                data-product-enquiry="true"
              >
                Request Product Access
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <Link to="/solutions" className="sol-btn sol-btn--ghost">
                View JervixOne OS
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
