import { Link } from "react-router-dom";
import AboutSection from "../../components/HomeSections/AboutSection";
import ClientStrip from "../../components/HomeSections/ClientStrip";
import HomeHero from "../../components/HomeSections/HomeHero";
import IndustriesSection from "../../components/HomeSections/IndustriesSection";
import ProcessSection from "../../components/HomeSections/ProcessSection";
import ServicesSection from "../../components/HomeSections/ServicesSection";
import StatsBand from "../../components/HomeSections/StatsBand";
import TechStackSection from "../../components/HomeSections/TechStackSection";
import ValuePillarsSection from "../../components/HomeSections/ValuePillarsSection";
import PreviewOfferSection from "../../components/HomeSections/PreviewOfferSection";
import SeoHead from "../../components/SEO/SeoHead";
import TrustAndResults from "../../components/TrustAndResults/TrustAndResults";
import {
  buildOrganizationSchema,
  JERVIX_ONE_SCHEMA,
  LOGO_URL,
  SITE_URL,
} from "../../data/seoBrand";
import { serviceSummaries, siteUrl } from "../../data/services";
import "./Home.scss";

const caseStudies = [
  {
    label: "SaaS operations",
    title: "Role-based work management platform",
    text: "Structured teams, tasks, records, reporting, and admin workflows for growing business operations.",
  },
  {
    label: "AI automation",
    title: "Workflow intelligence for service teams",
    text: "AI-assisted process mapping, data visibility, and automation opportunities for repetitive business tasks.",
  },
  {
    label: "Enterprise web",
    title: "Custom portals and dashboards",
    text: "Secure web applications with clean UX, integrations, and maintainable architecture for internal teams.",
  },
];

export default function Home() {
  const catalog = serviceSummaries.map((item) => ({
    name: item.title,
    description: item.description,
    url: `${SITE_URL}/services/${item.slug}`,
  }));

  return (
    <main className="home-redesign">
      <SeoHead
        title="Jervix Technologies | AI Development, Custom Software, Web, Mobile & SaaS Company"
        description="Jervix Technologies is an MSME-registered IT & Applied AI company in New Delhi & Patna building custom software, AI assistants & RAG systems, web & mobile apps, SaaS platforms, and cloud solutions."
        canonicalUrl={`${siteUrl}/`}
        ogImage={LOGO_URL}
        schema={[
          buildOrganizationSchema(catalog, `${SITE_URL}/`),
          JERVIX_ONE_SCHEMA,
        ]}
      />
      <HomeHero />
      <ClientStrip />
      <AboutSection />
      <StatsBand />
      <ServicesSection />
      <ValuePillarsSection />
      <IndustriesSection />
      <TechStackSection />
      <ProcessSection />

      <section className="section page-container proof-section" id="case-studies">
        <div className="section__intro">
          <p className="eyebrow">Case Studies</p>
          <h2>
            Software outcomes shaped around <span>real business requirements.</span>
          </h2>
          <p>
            We work across product planning, custom software, AI automation, SaaS platforms,
            enterprise workflows, and cloud-ready systems.
          </p>
        </div>
        <div className="proof-grid">
          {caseStudies.map((item) => (
            <article className="proof-card" key={item.title}>
              <span>{item.label}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <PreviewOfferSection />

      <TrustAndResults ctaHref="#demo" useRequestDemo />

      <section className="careers-band" id="careers" aria-labelledby="careers-band-heading">
        <div className="page-container careers-band__inner">
          <div className="careers-band__copy">
            <p className="eyebrow">Careers at Jervix</p>
            <h2 id="careers-band-heading">
              We build software for businesses and <span>empower ambitious engineers.</span>
            </h2>
            <p>
              Alongside our client engineering work, Jervix fosters a high-impact learning culture,
              mentorship, and career growth for engineering talent.
            </p>

            <ul className="careers-band__pillars" aria-label="Culture highlights">
              <li>
                <span className="careers-band__dot" aria-hidden="true" />
                <span>Real AI, SaaS &amp; cloud production systems</span>
              </li>
              <li>
                <span className="careers-band__dot" aria-hidden="true" />
                <span>1:1 engineering mentorship &amp; code reviews</span>
              </li>
              <li>
                <span className="careers-band__dot" aria-hidden="true" />
                <span>Structured growth across full-stack &amp; AI</span>
              </li>
            </ul>

            <div className="careers-band__actions">
              <Link to="/careers" className="primary-action">
                Explore Careers
                <svg
                  className="home-hero__arrow"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <a href="#demo" className="secondary-action" data-career-enquiry>
                Apply as a Candidate
              </a>
            </div>
          </div>

          <div className="careers-band__showcase">
            <div className="careers-band__media">
              <img
                src="/assets/jervix-career-interns-hero.png"
                alt="Jervix Technologies engineers and designers collaborating"
                width={1344}
                height={756}
                loading="lazy"
              />
            </div>

            <div className="careers-band__roles">
              <span className="careers-band__roles-label">Open Engineering &amp; Product Tracks</span>
              <div className="careers-band__roles-grid">
                {[
                  "Frontend Developer",
                  "Backend Developer",
                  "AI Engineer",
                  "UI/UX Designer",
                ].map((role) => (
                  <Link to="/careers#open-positions" className="careers-band__role" key={role}>
                    <span>{role}</span>
                    <span className="careers-band__role-arrow" aria-hidden="true">→</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
