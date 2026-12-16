import "./TrustAndResults.scss";

type TrustAndResultsProps = {
  ctaHref?: string;
  useRequestDemo?: boolean;
};

function QuoteGlyph({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="18"
      viewBox="0 0 24 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M9.6 1.2C4.9 3.5 2.4 7.3 2.4 11.4c0 2.9 1.9 5.1 4.4 5.1 2.2 0 3.9-1.7 3.9-3.9 0-2.1-1.5-3.7-3.6-3.9.4-2.3 1.9-4.3 4.1-5.6L9.6 1.2Zm11.7 0c-4.7 2.3-7.2 6.1-7.2 10.2 0 2.9 1.9 5.1 4.4 5.1 2.2 0 3.9-1.7 3.9-3.9 0-2.1-1.5-3.7-3.6-3.9.4-2.3 1.9-4.3 4.1-5.6l-1.6-1.9Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function TrustAndResults({
  ctaHref = "#demo",
  useRequestDemo = true,
}: TrustAndResultsProps) {
  return (
    <section className="trust-results" aria-labelledby="trust-results-heading">
      <div className="trust-results__inner">
        <header className="trust-results__header">
          <span className="trust-results__kicker">Trust and results</span>
          <h2 id="trust-results-heading">
            Built on trust,{" "}
            <span className="trust-results__heading-accent">proven by delivery</span>
          </h2>
          <p className="trust-results__subtitle">
            A word from our founder, and feedback from a client we built a complete platform for.
          </p>
        </header>

        <div className="trust-results__grid">
          <article className="trust-results__founder-card">
            <div className="trust-results__card-top">
              <span className="trust-results__pill">Founder&rsquo;s message</span>
              <QuoteGlyph className="trust-results__quote-icon trust-results__quote-icon--gold" />
              <blockquote className="trust-results__quote trust-results__quote--light">
                Every great product starts as a simple idea. Our job is to turn it into something
                that works, delivered on schedule, at a fair price, through a process you can
                trust. We do not just build software. We build long-term partnerships.
              </blockquote>
            </div>

            <div className="trust-results__author trust-results__author--founder">
              <span className="trust-results__avatar trust-results__avatar--founder" aria-hidden="true">
                BK
              </span>
              <div>
                <strong>Bipin Kumar</strong>
                <span>Founder and CEO, Jervix Technologies</span>
              </div>
            </div>
          </article>

          <article className="trust-results__client-card">
            <div className="trust-results__card-top">
              <QuoteGlyph className="trust-results__quote-icon trust-results__quote-icon--soft" />
              <p className="trust-results__client-meta">
                Client testimonial &nbsp;|&nbsp; Complete web platform
              </p>
              <blockquote className="trust-results__quote trust-results__quote--dark">
                &ldquo;Jervix Technologies delivered our complete web platform for Solidity Labs
                cleanly and on schedule. Bipin and his team understand technical and business
                requirements quickly and execute with high quality. Highly recommended for any
                startup or tech company looking for end-to-end development.&rdquo;
              </blockquote>
            </div>

            <div className="trust-results__client-footer">
              <div className="trust-results__author trust-results__author--client">
                <span className="trust-results__avatar trust-results__avatar--client" aria-hidden="true">
                  A
                </span>
                <div>
                  <strong>Amit</strong>
                  <span>
                    Solidity Labs &nbsp;|&nbsp;{" "}
                    <a
                      href="https://soliditylabs.tech"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      soliditylabs.tech
                    </a>
                  </span>
                </div>
              </div>

              <span className="trust-results__partner-badge">
                <span className="trust-results__partner-dot" aria-hidden="true" />
                Ongoing partner
              </span>
            </div>
          </article>
        </div>

        <div className="trust-results__cta-bar">
          <p>
            Have an idea?{" "}
            <span className="trust-results__cta-accent">Let&rsquo;s build it together.</span>
          </p>
          <a
            href={ctaHref}
            className="trust-results__cta-button"
            data-request-demo={useRequestDemo ? true : undefined}
          >
            Book a free call
          </a>
        </div>
      </div>
    </section>
  );
}
