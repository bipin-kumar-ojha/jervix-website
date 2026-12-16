import SeoHead from "../../components/SEO/SeoHead";
import { industries } from "../../components/HomeSections/homeSectionData";
import "./IndustriesPage.scss";

const approach = [
  {
    number: "01",
    title: "Understand your operations",
    text: "We learn how your teams, customers, data and existing systems work before recommending technology.",
  },
  {
    number: "02",
    title: "Design for industry reality",
    text: "We shape workflows around practical constraints, compliance needs, user expectations and growth priorities.",
  },
  {
    number: "03",
    title: "Build for measurable progress",
    text: "We deliver secure, scalable solutions that reduce friction and create clearer business outcomes.",
  },
];

export default function IndustriesPage() {
  return (
    <main className="industries-page">
      <SeoHead
        title="Industries We Serve | Jervix Technologies"
        description="Explore digital solutions built by Jervix Technologies for startups, ecommerce, finance, healthcare, education, real estate, logistics and professional services."
        canonicalUrl="https://www.jervix.com/industries"
        ogImage="https://www.jervix.com/assets/jervix-industries-hero.jpg"
      />

      <section className="industries-hero">
        <div className="industries-hero__backdrop" aria-hidden="true">
          <img
            src="/assets/jervix-industries-hero.jpg"
            alt=""
            width={1344}
            height={756}
            loading="eager"
            decoding="async"
          />
          <span className="industries-hero__scrim" />
        </div>

        <div className="industries-hero__inner">
          <div className="industries-hero__content">
            <span className="industries-pill">
              <span className="industries-pill__dot" aria-hidden="true" />
              Domain &amp; Industry Expertise
            </span>
            <h1>
              Technology Shaped Around <span>How Your Industry Works</span>
            </h1>
            <p>
              We combine software engineering, AI and practical business thinking to create
              solutions that fit real workflows, customer expectations and growth goals.
            </p>
            <div className="industries-hero__actions">
              <a href="#industries-list" className="industries-btn industries-btn--primary">
                Explore Industries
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
                className="industries-btn industries-btn--secondary"
                data-request-demo
              >
                Discuss Your Requirement
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="industries-list" id="industries-list">
        <div className="industries-shell">
          <header className="industries-heading">
            <span className="industries-eyebrow">Where we create value</span>
            <h2>
              Digital capabilities for <span>ambitious organizations</span>
            </h2>
            <p>
              Every engagement begins with your operating context—not a one-size-fits-all
              technology package.
            </p>
          </header>
          <div className="industries-grid">
            {industries.map((industry, index) => (
              <article className="industries-card" key={industry.title}>
                <span className="industries-card__number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="industries-card__icon">
                  <img src={industry.icon} alt="" />
                </span>
                <h3>{industry.title}</h3>
                <p>{industry.description}</p>
                <a href="#demo" data-request-demo>
                  Discuss a solution <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="industries-approach">
        <div className="industries-shell">
          <header className="industries-heading industries-heading--light">
            <span className="industries-eyebrow">Our approach</span>
            <h2>
              From industry context to <span>working software</span>
            </h2>
          </header>
          <div className="industries-approach__grid">
            {approach.map((item) => (
              <article key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="industries-cta industries-shell">
        <div>
          <span className="industries-eyebrow">Your industry, your roadmap</span>
          <h2>
            Let&apos;s plan a solution around <span>your business.</span>
          </h2>
          <p>Tell us what is slowing your team down or where you want to grow next.</p>
        </div>
        <a
          href="#demo"
          className="industries-btn industries-btn--primary"
          data-request-demo
        >
          Start a conversation
        </a>
      </section>
    </main>
  );
}
