import { Link } from "react-router-dom";
import EditorialText from "../../components/EditorialHeading/EditorialText";
import SeoHead from "../../components/SEO/SeoHead";
import { siteUrl } from "../../data/services";
import type { LegalDocumentConfig } from "./legalData";
import "./LegalPage.scss";

export default function LegalPage({ doc }: { doc: LegalDocumentConfig }) {
  const canonicalUrl = `${siteUrl}/${doc.slug}`;

  return (
    <main className="legal-page">
      <SeoHead
        title={doc.seoTitle}
        description={doc.seoDescription}
        canonicalUrl={canonicalUrl}
        ogImage={`${siteUrl}/assets/logo.png`}
        robots="noindex, follow"
        schema={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: doc.seoTitle,
          description: doc.seoDescription,
          url: canonicalUrl,
        }}
      />

      <section className="legal-hero">
        <div className="legal-shell">
          <span className="legal-hero__kicker">{doc.kicker}</span>
          <h1>
            <EditorialText text={doc.title} tailWords={1} />
          </h1>
          <p>{doc.subtitle}</p>
          <span className="legal-hero__updated">Last updated: {doc.lastUpdated}</span>
        </div>
      </section>

      <section className="legal-body">
        <div className="legal-shell legal-layout">
          <aside className="legal-toc" aria-label="On this page">
            <span className="legal-toc__title">Contents</span>
            <ul>
              {doc.sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.heading}</a>
                </li>
              ))}
            </ul>

            <div className="legal-toc__related">
              <span>Related pages</span>
              <Link to="/privacy-policy">Privacy Policy</Link>
              <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
              <Link to="/help">Help &amp; Support</Link>
            </div>
          </aside>

          <article className="legal-article">
            {doc.sections.map((section) => (
              <section id={section.id} key={section.id} className="legal-section">
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="legal-contact-card">
              <div>
                <strong>Need clarification?</strong>
                <p>
                  Contact Jervix Technologies at{" "}
                  <a href="mailto:info@jervix.com">info@jervix.com</a> or call{" "}
                  <a href="tel:+919507693321">+91-9507693321</a>.
                </p>
              </div>
              <Link to="/connect" className="legal-btn">
                Go to Connect
              </Link>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
