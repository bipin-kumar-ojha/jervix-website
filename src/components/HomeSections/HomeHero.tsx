export default function HomeHero() {
  return (
    <section className="home-hero" id="home">
      <div className="home-hero__backdrop" aria-hidden="true">
        <img
          src="/assets/jervix-home-hero.jpg"
          alt=""
          width={1344}
          height={756}
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <span className="home-hero__scrim" />
      </div>

      <div className="page-container home-hero__inner">
        <div className="home-hero__content">
          <span className="home-hero__badge">
            <span className="home-hero__badge-dot" aria-hidden="true" />
            AI &amp; Software Engineering
          </span>

          <h1>
            Software &amp; AI Systems <span>Built to Scale</span>
          </h1>

          <p>
            We design and engineer custom web apps, SaaS platforms, mobile apps, and AI workflows
            for growing businesses.
          </p>

          <div className="home-hero__actions">
            <a href="#services" className="primary-action">
              Explore Services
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
            </a>
            <a href="#contact" className="secondary-action" data-request-demo>
              Start a Project
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
