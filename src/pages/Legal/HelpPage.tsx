import { useState } from "react";
import { Link } from "react-router-dom";
import SeoHead from "../../components/SEO/SeoHead";
import { siteUrl } from "../../data/services";
import { helpCategories, helpFaqs, type HelpCategory } from "./legalData";
import "./LegalPage.scss";

export default function HelpPage() {
  const [activeCategory, setActiveCategory] = useState<HelpCategory>("all");
  const [openQuestion, setOpenQuestion] = useState<string>(helpFaqs[0].question);

  const visibleFaqs =
    activeCategory === "all"
      ? helpFaqs
      : helpFaqs.filter((item) => item.category === activeCategory);

  const canonicalUrl = `${siteUrl}/help`;

  return (
    <main className="legal-page">
      <SeoHead
        title="Help & Support | Jervix Technologies"
        description="Find answers about Jervix Technologies project quotes, SDLC delivery, website packages, GST billing, hosting, JervixOne, and support channels."
        canonicalUrl={canonicalUrl}
        ogImage={`${siteUrl}/assets/logo.png`}
        schema={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: helpFaqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }}
      />

      <section className="legal-hero">
        <div className="legal-shell">
          <span className="legal-hero__kicker">Support · Help Center</span>
          <h1>
            How can <span>we help?</span>
          </h1>
          <p>
            Clear answers on scoping, website packages, SDLC delivery, GST invoicing, and direct
            support with Jervix Technologies.
          </p>
        </div>
      </section>

      <section className="legal-body">
        <div className="legal-shell help-layout">
          <div className="help-channels" aria-label="Direct support channels">
            <a href="tel:+919507693321" className="help-channel">
              <small>Phone support</small>
              <strong>+91-9507693321</strong>
              <span>Mon–Sat · 10:00 AM – 7:00 PM IST</span>
            </a>
            <a
              href="https://wa.me/919507693321?text=Hi%20Jervix%20Technologies%2C%20I%20need%20help%20regarding%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="help-channel help-channel--green"
            >
              <small>WhatsApp helpdesk</small>
              <strong>Chat on WhatsApp</strong>
              <span>Fast responses for new &amp; active builds</span>
            </a>
            <a href="mailto:info@jervix.com" className="help-channel">
              <small>General support</small>
              <strong>info@jervix.com</strong>
              <span>Questions, account help &amp; enquiries</span>
            </a>
            <a href="mailto:sales@jervix.com" className="help-channel">
              <small>Projects &amp; partnerships</small>
              <strong>sales@jervix.com</strong>
              <span>Quotes, custom builds &amp; partnerships</span>
            </a>
          </div>

          <div className="help-faq-section">
            <div className="help-faq-head">
              <h2>Frequently Asked Questions</h2>
              <div className="help-filters" role="tablist" aria-label="Filter help topics">
                {helpCategories.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`help-filter${isActive ? " is-active" : ""}`}
                      onClick={() => setActiveCategory(cat.id)}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="help-faq-list">
              {visibleFaqs.map((faq) => {
                const isOpen = openQuestion === faq.question;
                return (
                  <article className={`help-faq-item${isOpen ? " is-open" : ""}`} key={faq.question}>
                    <button
                      type="button"
                      className="help-faq-item__trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenQuestion(isOpen ? "" : faq.question)}
                    >
                      <span>{faq.question}</span>
                      <span className="help-faq-item__icon" aria-hidden="true">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && <p className="help-faq-item__answer">{faq.answer}</p>}
                  </article>
                );
              })}
            </div>
          </div>

          <div className="legal-contact-card">
            <div>
              <strong>Still looking for something specific?</strong>
              <p>
                Explore our services, inspect JervixOne, or reach us directly on our Connect page.
              </p>
            </div>
            <div className="help-quick-links">
              <Link to="/services" className="legal-btn legal-btn--ghost">
                Services
              </Link>
              <Link to="/connect" className="legal-btn">
                Contact Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
