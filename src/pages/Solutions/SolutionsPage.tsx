import SeoHead from "../../components/SEO/SeoHead";
import { siteUrl } from "../../data/services";
import "./SolutionsPage.scss";

const eyebrow = "Business & Industry Solutions · JervixOne";
const title = "Enterprise Solutions";
const titleHighlight = "AI Operations & JervixOne OS";
const description =
  "Ready-to-deploy business and industry solutions by Jervix Technologies—combining JervixOne workforce management, AI automation workflows, client portals, and scalable operational reporting for growing companies across India and globally.";
const seoTitle =
  "Business & Industry Software Solutions | AI Operations & JervixOne | Jervix Technologies";
const seoDescription =
  "Discover turnkey industry software solutions by Jervix Technologies: JervixOne workforce & organization OS, AI knowledge automation, multi-branch portals, and real-time operational analytics.";
const heroBackdrop = "/assets/jervix-solutions-hero.jpg";
const primaryAction = "Request Solution Demo";
const secondaryAction = "Explore Industry Fit";

const introText =
  "Built for healthcare, fintech, logistics, education, and B2B service teams—our solutions combine JervixOne workforce governance with tailored AI assistants, workflow automation, and operational dashboards in one connected platform.";

const cards = [
  {
    icon: "/assets/jervix-icon/structure-icon.png",
    title: "Multi-branch workforce & hierarchy solutions",
    description:
      "Unify departments, designations, role-based approvals, and regional branch teams—designed for multi-office operations and scaling enterprises.",
  },
  {
    icon: "/assets/jervix-icon/task-management-icon.png",
    title: "AI-ready CRM, client & project execution",
    description:
      "Standardize client onboarding, milestone delivery, automated lead routing, and cross-team task tracking across high-velocity operations.",
  },
  {
    icon: "/assets/jervix-icon/reporting-icon.png",
    title: "Executive analytics & compliance visibility",
    description:
      "Monitor attendance, activity trails, service SLAs, and department productivity in real time for leadership decision-making.",
  },
];

const stats = [
  { value: "1", label: "Unified business solution suite" },
  { value: "RBAC", label: "Role-based enterprise governance" },
  { value: "24/7", label: "Live workflow & SLA visibility" },
];

const featureEyebrow = "Industry Use Cases & Platform Depth";
const featureDescription =
  "From startup operations and multi-tenant SaaS administration to compliance-heavy enterprise teams, our solutions adapt seamlessly to your sector workflows.";

const features = [
  {
    icon: "/assets/jervix-icon/role-management-icon.png",
    title: "Healthcare, Finance & Regulated Governance",
    description:
      "Enforce strict designation permissions, data audit logs, and accountable review workflows across clinical, financial, and advisory teams.",
  },
  {
    icon: "/assets/jervix-icon/activity-logs-icon.png",
    title: "Operations, Logistics & Field Team Tracking",
    description:
      "Track distributed field tasks, partner fulfillment milestones, attendance check-ins, and turnaround logs from one central command view.",
  },
  {
    icon: "/assets/jervix-icon/task-management-icon.png",
    title: "Service Agencies & SaaS Delivery Management",
    description:
      "Align client projects, sprint approvals, billable handoffs, and executive status reporting without scattered spreadsheets.",
  },
  {
    icon: "/assets/workflow-icons/launch-color.svg",
    title: "Fast Sector Rollout & AI Knowledge Integration",
    description:
      "Deploy JervixOne alongside private RAG assistants and WhatsApp/CRM automations configured specifically for your industry.",
  },
];

const spotlightText =
  "Whether you are rolling out JervixOne for internal organization management or adopting a custom industry portal with AI workflow intelligence, our team maps architecture, pilot rollout, and licensing to your exact business use case.";
const spotlightImage = "/assets/jervix-one-implementation.png";
const spotlightAlt =
  "Jervix One implementation journey with product modules and dashboard";

const ctaText =
  "Our team can help you understand fit, implementation, and product possibilities.";

export function SolutionsPage() {
  const pageUrl = `${siteUrl}/solutions`;
  const pageOgImage = `${siteUrl}${heroBackdrop}`;

  return (
    <main className="sol">
      <SeoHead
        title={seoTitle}
        description={seoDescription}
        canonicalUrl={pageUrl}
        ogImage={pageOgImage}
        schema={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: seoTitle,
          description: seoDescription,
          url: pageUrl,
        }}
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
                {primaryAction}
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" />
                </svg>
              </a>
              <a
                href="#demo"
                className="sol-btn sol-btn--ghost"
                data-product-enquiry="true"
              >
                {secondaryAction}
              </a>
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
              Built for modern organizations that need <span>visibility and control.</span>
            </h2>
            <p>{introText}</p>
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
            <span className="sol-eyebrow">What Jervix One Does</span>
            <h2>
              Three operating layers, <span>one platform.</span>
            </h2>
          </div>
          <div className="sol-pillars__grid">
            {cards.map((card, i) => (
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
              {featureEyebrow}
            </span>
            <h2>
              Everything growing companies need to <span>manage teams and workflows effectively.</span>
            </h2>
            <p>{featureDescription}</p>
          </div>
          <div className="sol-caps__grid">
            {features.map((feature, i) => (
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
              <img src={spotlightImage} alt={spotlightAlt} />
            </div>
          </div>
          <div className="sol-spotlight__copy">
            <span className="sol-eyebrow">{eyebrow}</span>
            <h2>
              Transform how your organization <span>works every day.</span>
            </h2>
            <p>{spotlightText}</p>
            <a
              href="#demo"
              className="sol-btn sol-btn--primary"
              data-product-enquiry="true"
            >
              Send Enquiry
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* CTA — light editorial card above dark footer */}
      <section className="sol-cta">
        <div className="sol-shell">
          <div className="sol-cta__inner">
            <div>
              <span className="sol-eyebrow">Next Step</span>
              <h2>
                Ask for a Jervix One enquiry or <span>product consultation.</span>
              </h2>
              <p>{ctaText}</p>
            </div>
            <div className="sol-cta__actions">
              <a
                href="#demo"
                className="sol-btn sol-btn--primary"
                data-product-enquiry="true"
              >
                Submit Jervix One Enquiry
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a
                href="#demo"
                className="sol-btn sol-btn--ghost"
                data-request-demo
              >
                Book a Consultation
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default SolutionsPage;
