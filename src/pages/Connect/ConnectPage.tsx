import { useEffect, useRef, useState } from "react";
import type { CSSProperties, FormEvent, KeyboardEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import CardBadgeIcon from "../../components/common/CardBadgeIcon";
import SeoHead from "../../components/SEO/SeoHead";
import TrustAndResults from "../../components/TrustAndResults/TrustAndResults";
import { useDemoPreview } from "../../context/DemoPreviewContext";
import {
  ActionIcon,
  BuildExampleIcon,
  ServiceIcon,
  TabCategoryIcon,
  WhyIcon,
} from "./ConnectIcons";
import {
  buildCategories,
  buildVCardContent,
  buildWhatsAppUrl,
  CONNECT_CONTACT,
  connectPageSeo,
  connectSchemas,
  connectServices,
  contactTopics,
  getWhatsAppGreeting,
  hostingOptions,
  jervixMailFeatures,
  jervixOneFeatures,
  packageModes,
  partnershipPoints,
  paymentAndScopeTerms,
  sdlcSteps,
  whyJervixItems,
  type BuildCategoryId,
  type PackageModeId,
} from "./connectData";
import "./ConnectPage.scss";

export default function ConnectPage() {
  const { search } = useLocation();
  const { openModal } = useDemoPreview();
  const [activeTab, setActiveTab] = useState<BuildCategoryId>("saas");
  const [activePackageMode, setActivePackageMode] = useState<PackageModeId>("ready");
  const [selectedTopic, setSelectedTopic] = useState<string>("Website");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [vcardSaved, setVcardSaved] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const packageTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const pageRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    document.body.classList.add("connect-page-active");
    return () => {
      document.body.classList.remove("connect-page-active");
    };
  }, []);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) {
      return;
    }

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      return;
    }

    root.classList.add("has-reveal");
    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.96) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -16px 0px" }
    );

    const revealPassedOrVisible = () => {
      const cutoff = window.innerHeight * 0.96;
      targets.forEach((el) => {
        if (el.classList.contains("is-visible")) {
          return;
        }
        const rect = el.getBoundingClientRect();
        if (rect.top <= cutoff) {
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      });
    };

    targets.forEach((el) => observer.observe(el));
    revealPassedOrVisible();

    window.addEventListener("scroll", revealPassedOrVisible, { passive: true });
    window.addEventListener("resize", revealPassedOrVisible, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", revealPassedOrVisible);
      window.removeEventListener("resize", revealPassedOrVisible);
    };
  }, []);

  const currentCategory =
    buildCategories.find((category) => category.id === activeTab) ?? buildCategories[0];

  const currentPackageMode =
    packageModes.find((mode) => mode.id === activePackageMode) ?? packageModes[0];

  const handlePackageTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
      return;
    }

    event.preventDefault();
    const nextIndex =
      event.key === "ArrowRight"
        ? (index + 1) % packageModes.length
        : (index - 1 + packageModes.length) % packageModes.length;
    const nextMode = packageModes[nextIndex];
    setActivePackageMode(nextMode.id);
    packageTabRefs.current[nextIndex]?.focus();
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
      return;
    }

    event.preventDefault();
    const nextIndex =
      event.key === "ArrowRight"
        ? (index + 1) % buildCategories.length
        : (index - 1 + buildCategories.length) % buildCategories.length;
    const nextCategory = buildCategories[nextIndex];
    setActiveTab(nextCategory.id);
    tabRefs.current[nextIndex]?.focus();
  };

  const handleDownloadVCard = () => {
    const vcardText = buildVCardContent();
    const blob = new Blob([vcardText], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Jervix-Technologies.vcf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setVcardSaved(true);
    window.setTimeout(() => setVcardSaved(false), 3000);
  };

  const handleWhatsAppFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parts = [
      getWhatsAppGreeting(search).intro,
      selectedTopic ? `Interested in: ${selectedTopic}` : "",
      name.trim() ? `Name: ${name.trim()}` : "",
      phone.trim() ? `Phone: ${phone.trim()}` : "",
      message.trim() ? `Project idea: ${message.trim()}` : "",
    ].filter(Boolean);

    window.open(buildWhatsAppUrl(parts.join("\n"), search), "_blank", "noopener,noreferrer");
  };

  const scrollToContact = () => {
    const contactEl = document.getElementById("connect-contact");
    contactEl?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="connect-page" ref={pageRef}>
      <SeoHead
        title={connectPageSeo.title}
        description={connectPageSeo.description}
        canonicalUrl={connectPageSeo.canonicalUrl}
        ogImage={connectPageSeo.ogImage}
        robots={connectPageSeo.robots}
        schema={connectSchemas}
      />

      {/* 1. HERO (Premium Architectural Split Showcase) */}
      <section className="connect-hero" aria-labelledby="connect-hero-heading">
        <div className="connect-shell connect-hero__grid">
          <div className="connect-hero__copy">
            <span className="connect-hero__pill">
              <span className="connect-hero__pill-dot" aria-hidden="true" />
              Startup Software Partner
            </span>

            <h1 id="connect-hero-heading">
              From idea to <span>impact.</span>
            </h1>

            <p className="connect-hero__subtext">
              Jervix Technologies builds websites, apps, SaaS products and AI automation with
              premium quality and startup-friendly pricing.
            </p>

            <div className="connect-hero__actions">
              <a href={CONNECT_CONTACT.phoneHref} className="connect-btn connect-btn--hero-primary">
                <ActionIcon name="phone" />
                Book a free call
              </a>
              <a
                href={buildWhatsAppUrl(undefined, search)}
                target="_blank"
                rel="noopener"
                className="connect-btn connect-btn--hero-ghost"
              >
                <ActionIcon name="whatsapp" />
                WhatsApp us
              </a>
            </div>

            <div className="connect-hero__proofs" aria-label="Key highlights">
              <div className="connect-hero__proof">
                <strong>SDLC</strong>
                <span>Structured delivery</span>
              </div>
              <div className="connect-hero__proof">
                <strong>24 hrs</strong>
                <span>Free quote &amp; plan</span>
              </div>
              <div className="connect-hero__proof">
                <strong>Live</strong>
                <span>JervixOne &amp; JervixMail</span>
              </div>
            </div>
          </div>

          <div className="connect-hero__visual">
            <div className="connect-hero__halo" aria-hidden="true" />
            <div className="connect-hero__bezel">
              <div className="connect-hero__bezel-bar" aria-hidden="true">
                <div className="connect-hero__bezel-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="connect-hero__bezel-label">Web · Mobile · SaaS · AI</span>
              </div>
              <div className="connect-hero__frame">
                <img
                  src="/assets/jervix-connect-hero.png"
                  alt="Laptop SaaS analytics dashboard, mobile app interface, and AI automation workflows built by Jervix Technologies"
                  width={1152}
                  height={864}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>
            </div>
            <div className="connect-hero__float-badge">
              <span className="connect-hero__float-dot" aria-hidden="true" />
              <span>Startup-friendly pricing · Clear milestones</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY JERVIX (Compact Horizontal Strip) */}
      <section className="connect-why" aria-labelledby="connect-why-heading">
        <div className="connect-shell connect-why__layout">
          <div className="connect-why__lead" data-reveal="up">
            <span className="connect-kicker">Why Jervix</span>
            <h2 id="connect-why-heading">
              Built for <span>better outcomes.</span>
            </h2>
          </div>

          <div className="connect-why__grid">
            {whyJervixItems.map((item, idx) => (
              <article
                className="connect-why__item"
                key={item.title}
                data-reveal="up"
                style={{ "--stagger": idx } as CSSProperties}
              >
                <span className="connect-icon-box" aria-hidden="true">
                  <WhyIcon name={item.icon} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR SERVICES (3x2 Cards on Soft Tint) */}
      <section className="connect-section connect-section--tint" aria-labelledby="connect-services-heading">
        <div className="connect-shell">
          <div className="connect-section__head" data-reveal="up">
            <span className="connect-kicker">Our services</span>
            <h2 id="connect-services-heading">
              Everything you need to <span>launch and grow.</span>
            </h2>
            <p>
              As a software development company for startups and growing businesses, we handle
              design, software, AI automation, and digital marketing.
            </p>
          </div>

          <div className="connect-services__grid">
            {connectServices.map((service, idx) => (
              <article
                className="connect-service-card"
                key={service.title}
                data-reveal="up"
                style={{ "--stagger": idx } as CSSProperties}
              >
                <span className="connect-icon-box" aria-hidden="true">
                  <ServiceIcon name={service.icon} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.benefit}</p>
                <Link to={service.href} className="connect-service-card__link">
                  {service.linkLabel}
                  <ActionIcon name="arrow" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHAT WE CAN BUILD FOR YOU (Category Tabs + Elevated Icon Cards) */}
      <section className="connect-section" aria-labelledby="connect-build-heading">
        <div className="connect-shell">
          <div className="connect-section__head" data-reveal="up">
            <span className="connect-kicker">What we can build for you</span>
            <h2 id="connect-build-heading">
              Real products for <span>real business problems.</span>
            </h2>
            <p>Choose a category to see examples we can build for your business.</p>
          </div>

          <div className="connect-tabs" role="tablist" aria-label="Project categories" data-reveal="up">
            {buildCategories.map((category, index) => {
              const isSelected = category.id === activeTab;
              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${category.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${category.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  className={`connect-tabs__btn${isSelected ? " is-active" : ""}`}
                  onClick={() => setActiveTab(category.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  <TabCategoryIcon name={category.id} />
                  <span>{category.label}</span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`panel-${currentCategory.id}`}
            aria-labelledby={`tab-${currentCategory.id}`}
            className="connect-build__panel"
          >
            <div className="connect-build__grid" key={currentCategory.id}>
              {currentCategory.examples.map((example, idx) => (
                <article
                  className="connect-build__card connect-build__card--animate"
                  key={example.title}
                  style={{ "--stagger": idx } as CSSProperties}
                >
                  <span className="connect-build__icon" aria-hidden="true">
                    <BuildExampleIcon name={example.icon} />
                  </span>
                  <div className="connect-build__body">
                    <div className="connect-build__card-top">
                      <h3>{example.title}</h3>
                    </div>
                    <p>{example.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="connect-build__closing-wrap">
            <p className="connect-build__closing">
              Have a different idea?{" "}
              <a href="#connect-contact">
                We can build that too
                <ActionIcon name="arrow" />
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* 4B. WEBSITE PACKAGES & TRANSPARENT PRICING (From Official Brochure) */}
      <section
        className="connect-section connect-section--tint connect-packages"
        id="connect-packages"
        aria-labelledby="connect-packages-heading"
      >
        <div className="connect-shell">
          <div className="connect-packages__head" data-reveal="up">
            <div className="connect-section__head">
              <span className="connect-kicker">Website packages</span>
              <h2 id="connect-packages-heading">
                Choose the way you want to <span>build your website.</span>
              </h2>
              <p>
                Clear pricing for Ready Theme, Client Reference Design, and Custom &amp; Dynamic
                builds. 18% GST extra with official GST invoice.
              </p>
            </div>

            <div className="connect-tabs connect-tabs--packages" role="tablist" aria-label="Website package modes">
              {packageModes.map((mode, index) => {
                const isSelected = mode.id === activePackageMode;
                return (
                  <button
                    key={mode.id}
                    ref={(el) => {
                      packageTabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`pkg-tab-${mode.id}`}
                    aria-selected={isSelected}
                    aria-controls={`pkg-panel-${mode.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    className={`connect-tabs__btn${isSelected ? " is-active" : ""}`}
                    onClick={() => setActivePackageMode(mode.id)}
                    onKeyDown={(event) => handlePackageTabKeyDown(event, index)}
                  >
                    <span>{mode.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            id={`pkg-panel-${currentPackageMode.id}`}
            aria-labelledby={`pkg-tab-${currentPackageMode.id}`}
            className="connect-packages__panel"
            key={currentPackageMode.id}
          >
            <div className="connect-packages__mode-bar">
              <span className="connect-packages__mode-tag">{currentPackageMode.tagline}</span>
              <p>{currentPackageMode.description}</p>
            </div>

            {currentPackageMode.tiers && (
              <div className="connect-packages__grid">
                {currentPackageMode.tiers.map((tier, idx) => (
                  <article
                    className={`connect-pkg-card${tier.featured ? " is-featured" : ""}`}
                    key={tier.name}
                    style={{ "--stagger": idx } as CSSProperties}
                  >
                    <div className="connect-pkg-card__top">
                      <span className="connect-pkg-card__badge">{tier.badge}</span>
                      {tier.featured && <span className="connect-pkg-card__popular">Popular</span>}
                    </div>
                    <h3>{tier.name}</h3>
                    <div className="connect-pkg-card__price">
                      <strong>{tier.price}</strong>
                      <span>+ 18% GST · GST invoice</span>
                    </div>
                    <p className="connect-pkg-card__summary">{tier.summary}</p>
                    <ul className="connect-pkg-card__features">
                      {tier.features.map((feature) => (
                        <li key={feature}>
                          <span className="connect-pkg-card__check" aria-hidden="true">
                            <ActionIcon name="check" />
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={buildWhatsAppUrl(
                        `Hi Jervix Technologies, I am interested in the ${currentPackageMode.label} - ${tier.name} (${tier.price} + GST) website package.`
                      )}
                      target="_blank"
                      rel="noopener"
                      className={`connect-btn connect-btn--full ${
                        tier.featured ? "connect-btn--hero-primary" : "connect-btn--blue"
                      }`}
                    >
                      <ActionIcon name="whatsapp" />
                      Choose {tier.name}
                    </a>
                  </article>
                ))}
              </div>
            )}

            {currentPackageMode.customRates && (
              <div className="connect-packages__custom-grid">
                {currentPackageMode.customRates.map((rate, idx) => (
                  <article
                    className="connect-custom-card"
                    key={rate.title}
                    style={{ "--stagger": idx } as CSSProperties}
                  >
                    <div className="connect-custom-card__head">
                      <span className="connect-custom-card__tag">{rate.tag}</span>
                      <strong className="connect-custom-card__price">{rate.price}</strong>
                    </div>
                    <h3>{rate.title}</h3>
                    <p>{rate.tech}</p>
                    <div className="connect-custom-card__foot">
                      <span>18% GST extra · Written proposal</span>
                      <a
                        href={buildWhatsAppUrl(
                          `Hi Jervix Technologies, I would like a proposal for ${rate.title} (${rate.price} + GST).`
                        )}
                        target="_blank"
                        rel="noopener"
                      >
                        Request quote
                        <ActionIcon name="arrow" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            )}

            <p className="connect-packages__footnote">{currentPackageMode.footnote}</p>
          </div>
        </div>
      </section>

      {/* 4C. HOSTING OPTIONS & CLEAR TERMS */}
      <section className="connect-section connect-hosting" aria-labelledby="connect-hosting-heading">
        <div className="connect-shell">
          <div className="connect-section__head" data-reveal="up">
            <span className="connect-kicker">Hosting &amp; terms</span>
            <h2 id="connect-hosting-heading">
              Transparent costs and clear responsibilities <span>from day one.</span>
            </h2>
          </div>

          <div className="connect-hosting__grid">
            {hostingOptions.map((option, idx) => (
              <article
                className={`connect-hosting__card${option.type === "jervix" ? " is-accent" : ""}`}
                key={option.title}
                data-reveal="up"
                style={{ "--stagger": idx } as CSSProperties}
              >
                <div className="connect-hosting__card-top">
                  <span className="connect-icon-box" aria-hidden="true">
                    <ActionIcon name="server" />
                  </span>
                  <span className="connect-hosting__badge">{option.badge}</span>
                </div>
                <h3>{option.title}</h3>
                <p>{option.description}</p>
                <ul>
                  {option.points.map((point) => (
                    <li key={point}>
                      <span className="connect-hosting__check" aria-hidden="true">
                        <ActionIcon name="check" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="connect-hosting__terms" data-reveal="up">
            <span className="connect-hosting__terms-title">Payment terms &amp; scope notes</span>
            <ul>
              {paymentAndScopeTerms.map((term) => (
                <li key={term}>{term}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. FLAGSHIP PRODUCTS SPOTLIGHT (JervixMail & JervixOne Editorial Bento Showcase) */}
      <section className="connect-section connect-product" aria-labelledby="connect-jervixmail-heading">
        <div className="connect-shell">
          {/* JervixMail Superior Product Spotlight */}
          <div className="connect-product__box connect-product__box--jervixmail" data-reveal="up">
            <div className="connect-product__grid">
              <div className="connect-product__info">
                <div className="connect-product__brand">
                  <span className="connect-product__pill">
                    <span className="connect-product__live-dot" aria-hidden="true" />
                    Flagship Email Product
                  </span>
                  <span className="connect-product__offer-badge">
                    Year-End Offer · ₹499/mo till 31st Dec
                  </span>
                </div>

                <h2 id="connect-jervixmail-heading">
                  Jervix<span>Mail</span>
                </h2>
                <p className="connect-product__tagline">
                  Personalized group email studio built for high-conversion outreach.
                </p>
                <p className="connect-product__desc">
                  Create reusable dynamic email templates, import contact groups via CSV or manual
                  entry, and send bulk campaigns where every email automatically includes the
                  recipient&rsquo;s name and business—backed by real-time delivery analytics.
                </p>

                <ul className="connect-product__features">
                  {jervixMailFeatures.map((feature) => (
                    <li key={feature}>
                      <span className="connect-product__feature-num" aria-hidden="true">
                        <CardBadgeIcon name="check" size={14} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="connect-product__actions">
                  <a
                    href="#demo"
                    className="connect-btn connect-btn--blue"
                    data-product-enquiry="true"
                    data-product-name="JervixMail"
                  >
                    Request JervixMail Demo
                    <ActionIcon name="arrow" />
                  </a>
                  <Link to="/products/jervixmail" className="connect-btn connect-btn--outline">
                    Explore JervixMail
                  </Link>
                </div>
              </div>

              <div className="connect-product__showcase" data-reveal="scale">
                <div
                  className="connect-product__backdrop connect-product__backdrop--teal"
                  aria-hidden="true"
                />
                <div className="connect-product__frame">
                  <img
                    src="/assets/jervixMail.png"
                    alt="JervixMail workspace showing template library, contact groups, and live delivery analytics"
                    width={3456}
                    height={1754}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="connect-product__stats">
                  <div>
                    <strong>Dynamic</strong>
                    <span>Personalized emails</span>
                  </div>
                  <div>
                    <strong>CSV + Groups</strong>
                    <span>Contact sync</span>
                  </div>
                  <div>
                    <strong>₹499/mo</strong>
                    <span>Till 31st Dec</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* JervixOne Spotlight */}
          <div className="connect-product__box" data-reveal="up" aria-labelledby="connect-jervixone-heading">
            <div className="connect-product__grid">
              <div className="connect-product__info">
                <div className="connect-product__brand">
                  <span className="connect-product__pill">
                    <span className="connect-product__live-dot" aria-hidden="true" />
                    Our live product
                  </span>
                  <a
                    href={CONNECT_CONTACT.jervixOneUrl}
                    target="_blank"
                    rel="noopener"
                    className="connect-product__domain"
                  >
                    one.jervix.com
                  </a>
                </div>

                <h2 id="connect-jervixone-heading">
                  Jervix<span>One</span>
                </h2>
                <p className="connect-product__tagline">
                  One connected operating layer for growing teams.
                </p>
                <p className="connect-product__desc">
                  JervixOne is our live workforce, project, and organization management platform
                  built for startups and growing businesses. It brings departments, task delivery,
                  daily logs, and permissions into one structured workspace.
                </p>

                <ul className="connect-product__features">
                  {jervixOneFeatures.map((feature) => (
                    <li key={feature}>
                      <span className="connect-product__feature-num" aria-hidden="true">
                        <CardBadgeIcon name="check" size={14} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="connect-product__actions">
                  <a
                    href={CONNECT_CONTACT.jervixOneUrl}
                    target="_blank"
                    rel="noopener"
                    className="connect-btn connect-btn--blue"
                  >
                    Explore JervixOne
                    <ActionIcon name="arrow" />
                  </a>
                  <Link to="/solutions" className="connect-btn connect-btn--outline">
                    Platform overview
                  </Link>
                </div>
              </div>

              <div className="connect-product__showcase" data-reveal="scale">
                <div className="connect-product__backdrop" aria-hidden="true" />
                <div className="connect-product__frame">
                  <img
                    src="/assets/jervix-one-product-hero.png"
                    alt="JervixOne platform interface showcase across laptop and tablet devices"
                    width={1672}
                    height={941}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="connect-product__stats">
                  <div>
                    <strong>1 Platform</strong>
                    <span>Unified operations</span>
                  </div>
                  <div>
                    <strong>Role-Based</strong>
                    <span>Access control</span>
                  </div>
                  <div>
                    <strong>Live Logs</strong>
                    <span>Team visibility</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="connect-product__note">
            <span className="connect-product__note-dot" aria-hidden="true" />
            Both JervixMail and JervixOne are live and ready for workspace onboarding.
          </p>
        </div>
      </section>

      {/* 6. PARTNER WITH US (Soft Tinted Split with Real Photo Left & Copy Right) */}
      <section className="connect-section connect-partner" aria-labelledby="connect-partner-heading">
        <div className="connect-shell connect-partner__layout">
          <div className="connect-partner__visual" data-reveal="left">
            <div className="connect-partner__frame">
              <img
                src="/assets/jervix-partnership-growth.jpg"
                alt="Business partner and Jervix technology lead reviewing a product growth dashboard together"
                width={1152}
                height={864}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="connect-partner__badge">
              <span className="connect-partner__badge-dot" aria-hidden="true" />
              Tech + Market Partnership
            </div>
          </div>

          <div className="connect-partner__intro" data-reveal="right">
            <span className="connect-kicker">Partner with us</span>
            <h2 id="connect-partner-heading">
              Let&rsquo;s grow <span>together.</span>
            </h2>
            <p>
              We work with companies and domain leaders on partnerships, including a revenue-sharing
              model, where we build and run the technology and you bring the market, domain
              knowledge, or customers.
            </p>

            <ul className="connect-partner__points">
              {partnershipPoints.map((point) => (
                <li key={point.title} title={point.description}>
                  <span className="connect-partner__check" aria-hidden="true">
                    <ActionIcon name="check" />
                  </span>
                  <div>
                    <strong>{point.title}</strong>
                    <span>{point.description}</span>
                  </div>
                </li>
              ))}
            </ul>

            <a
              href={`mailto:${CONNECT_CONTACT.salesEmail}?subject=Partnership%20enquiry`}
              className="connect-btn connect-btn--blue"
            >
              <ActionIcon name="mail" />
              Discuss a partnership
            </a>
          </div>
        </div>
      </section>

      {/* 7. HOW WE DELIVER (Structured 2-Column Vertical SDLC Timeline) */}
      <section className="connect-section connect-sdlc" aria-labelledby="connect-sdlc-heading">
        <div className="connect-shell connect-sdlc__layout">
          <div className="connect-sdlc__intro" data-reveal="up">
            <span className="connect-kicker">How we deliver</span>
            <h2 id="connect-sdlc-heading">
              A clear process <span>from start to finish.</span>
            </h2>
            <p>
              Every project follows a structured process, so you always know what is happening.
            </p>

            <div className="connect-sdlc__card">
              <span className="connect-sdlc__card-label">Built for full visibility</span>
              <ul>
                <li>
                  <span className="connect-sdlc__check" aria-hidden="true">
                    <ActionIcon name="check" />
                  </span>
                  <span>Clear scope &amp; timeline upfront</span>
                </li>
                <li>
                  <span className="connect-sdlc__check" aria-hidden="true">
                    <ActionIcon name="check" />
                  </span>
                  <span>Weekly previews &amp; milestone reviews</span>
                </li>
                <li>
                  <span className="connect-sdlc__check" aria-hidden="true">
                    <ActionIcon name="check" />
                  </span>
                  <span>Dedicated post-launch support</span>
                </li>
              </ul>
            </div>
          </div>

          <ol className="connect-timeline">
            {sdlcSteps.map((item, idx) => (
              <li
                className={`connect-timeline__step${idx === 0 ? " is-first" : ""}`}
                key={item.step}
                data-reveal="up"
                style={{ "--stagger": idx } as CSSProperties}
              >
                <span className="connect-timeline__marker" aria-hidden="true">
                  {item.step}
                </span>
                <div className="connect-timeline__body">
                  <span className="connect-timeline__phase">Step {item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <TrustAndResults ctaHref="tel:+919507693321" useRequestDemo={false} />

      {/* 8. FREE BUSINESS HOMEPAGE BOOKING CTA + STARTUP OFFER */}
      <section className="connect-section connect-preview" id="connect-homepage-offer" aria-labelledby="connect-preview-heading">
        <div className="connect-shell">
          <div className="connect-preview__card" data-reveal="up">
            <div className="connect-preview__copy">
              <span className="connect-kicker">Complimentary Business Offer</span>
              <h2 id="connect-preview-heading">
                Book your custom business homepage <span>for free.</span>
              </h2>
              <p>
                Share your startup or business details with Jervix Technologies to receive a
                custom, mobile-ready website homepage crafted in 24 hours—with ₹0 upfront cost
                and zero obligation.
              </p>
            </div>
            <div className="connect-preview__actions">
              <button
                type="button"
                className="connect-btn connect-btn--hero-primary"
                onClick={() => openModal()}
              >
                Book Free Homepage
                <ActionIcon name="arrow" />
              </button>
              <a
                href={buildWhatsAppUrl("Hi Jervix Technologies, I would like to book a Free Business Homepage.")}
                target="_blank"
                rel="noopener noreferrer"
                className="connect-btn connect-btn--outline"
              >
                <ActionIcon name="whatsapp" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. STARTUP OFFER BANNER (Full-Width Dark Navy Strip) */}
      <section className="connect-offer" aria-labelledby="connect-offer-heading">
        <div className="connect-shell connect-offer__inner" data-reveal="up">
          <div>
            <span className="connect-kicker connect-kicker--light">Startup offer</span>
            <h2 id="connect-offer-heading">
              Free consultation. Get a clear plan and quote <span>within 24 hours.</span>
            </h2>
          </div>
          <button
            type="button"
            className="connect-btn connect-btn--hero-primary"
            onClick={scrollToContact}
          >
            Get your 24-hour plan
            <ActionIcon name="arrow" />
          </button>
        </div>
      </section>

      {/* 9. CONTACT (Unified Midnight Concierge + WhatsApp Composer Studio) */}
      <section
        className="connect-section connect-contact"
        id="connect-contact"
        aria-labelledby="connect-contact-heading"
      >
        <div className="connect-shell">
          <div className="connect-contact__header" data-reveal="up">
            <span className="connect-kicker">Contact</span>
            <h2 id="connect-contact-heading">
              Have an idea? <span>Let&rsquo;s talk.</span>
            </h2>
            <p>
              Reach out directly by call, WhatsApp, or email—or save our contact card to your
              phone for later.
            </p>
          </div>

          <div className="connect-contact__studio" data-reveal="up">
            <aside className="connect-contact__dock" aria-label="Direct contact channels">
              <div className="connect-contact__dock-top">
                <span className="connect-contact__status">
                  <span className="connect-contact__status-dot" aria-hidden="true" />
                  Replies in minutes · Free consultation
                </span>
                <h3>Direct channels</h3>
                <p>
                  Connect directly with our team for a clear scope, timeline, and transparent quote.
                </p>
              </div>

              <div className="connect-contact__channels">
                <a href={CONNECT_CONTACT.phoneHref} className="connect-contact__channel">
                  <span className="connect-contact__channel-icon" aria-hidden="true">
                    <ActionIcon name="phone" />
                  </span>
                  <span className="connect-contact__channel-text">
                    <small>Call directly</small>
                    <strong>{CONNECT_CONTACT.phoneDisplay}</strong>
                  </span>
                  <span className="connect-contact__channel-arrow" aria-hidden="true">
                    <ActionIcon name="arrow" />
                  </span>
                </a>

                <a
                  href={buildWhatsAppUrl(undefined, search)}
                  target="_blank"
                  rel="noopener"
                  className="connect-contact__channel connect-contact__channel--whatsapp"
                >
                  <span
                    className="connect-contact__channel-icon connect-contact__channel-icon--green"
                    aria-hidden="true"
                  >
                    <ActionIcon name="whatsapp" />
                  </span>
                  <span className="connect-contact__channel-text">
                    <small>WhatsApp chat</small>
                    <strong>{CONNECT_CONTACT.phoneDisplay}</strong>
                  </span>
                  <span className="connect-contact__channel-arrow" aria-hidden="true">
                    <ActionIcon name="arrow" />
                  </span>
                </a>

                <a
                  href={`mailto:${CONNECT_CONTACT.salesEmail}?subject=Project%20enquiry`}
                  className="connect-contact__channel"
                >
                  <span className="connect-contact__channel-icon" aria-hidden="true">
                    <ActionIcon name="mail" />
                  </span>
                  <span className="connect-contact__channel-text">
                    <small>Business &amp; sales</small>
                    <strong>{CONNECT_CONTACT.salesEmail}</strong>
                  </span>
                  <span className="connect-contact__channel-arrow" aria-hidden="true">
                    <ActionIcon name="arrow" />
                  </span>
                </a>

                <a
                  href={`mailto:${CONNECT_CONTACT.infoEmail}?subject=General%20enquiry`}
                  className="connect-contact__channel"
                >
                  <span className="connect-contact__channel-icon" aria-hidden="true">
                    <ActionIcon name="mail" />
                  </span>
                  <span className="connect-contact__channel-text">
                    <small>General enquiries</small>
                    <strong>{CONNECT_CONTACT.infoEmail}</strong>
                  </span>
                  <span className="connect-contact__channel-arrow" aria-hidden="true">
                    <ActionIcon name="arrow" />
                  </span>
                </a>
              </div>

              <div className="connect-contact__dock-footer">
                <button
                  type="button"
                  onClick={handleDownloadVCard}
                  className={`connect-contact__vcard-btn${vcardSaved ? " is-saved" : ""}`}
                >
                  <ActionIcon name={vcardSaved ? "check" : "download"} />
                  <span>{vcardSaved ? "Contact saved (.vcf)" : "Save our contact card"}</span>
                </button>
                <Link to="/services" className="connect-contact__explore-link">
                  Explore services
                  <ActionIcon name="arrow" />
                </Link>
              </div>
            </aside>

            <form
              className="connect-contact__composer"
              onSubmit={handleWhatsAppFormSubmit}
              aria-label="Send a quick message on WhatsApp"
            >
              <div className="connect-contact__composer-head">
                <h3>Send a quick message</h3>
                <p>Select a topic or write a note below to continue straight on WhatsApp.</p>
              </div>

              <div className="connect-contact__topics" role="group" aria-label="Project topic">
                {contactTopics.map((topic) => {
                  const isActive = selectedTopic === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      className={`connect-contact__topic${isActive ? " is-active" : ""}`}
                      aria-pressed={isActive}
                      onClick={() => setSelectedTopic(isActive ? "" : topic)}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>

              <div className="connect-field-row">
                <div className="connect-field">
                  <label htmlFor="connect-name">Your name</label>
                  <input
                    id="connect-name"
                    type="text"
                    name="name"
                    placeholder="Rohan Sharma"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </div>

                <div className="connect-field">
                  <label htmlFor="connect-phone">Phone number</label>
                  <input
                    id="connect-phone"
                    type="tel"
                    name="phone"
                    placeholder="+91 98XXXXXXXX"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                  />
                </div>
              </div>

              <div className="connect-field">
                <label htmlFor="connect-message">What would you like to build?</label>
                <textarea
                  id="connect-message"
                  name="message"
                  rows={4}
                  placeholder="Tell us briefly about your project, goals, or timeline..."
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                />
              </div>

              <div className="connect-contact__composer-actions">
                <button
                  type="submit"
                  className="connect-btn connect-btn--whatsapp connect-btn--full"
                >
                  <ActionIcon name="whatsapp" />
                  Send on WhatsApp
                </button>
                <p className="connect-contact__form-note">
                  Opens WhatsApp with your message prefilled for Jervix Technologies.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 10. MOBILE STICKY BOTTOM BAR */}
      <nav className="connect-mobile-bar" aria-label="Quick contact actions">
        <a href={CONNECT_CONTACT.phoneHref} className="connect-mobile-bar__item">
          <ActionIcon name="phone" />
          <span>Call</span>
        </a>
        <a
          href={buildWhatsAppUrl(undefined, search)}
          target="_blank"
          rel="noopener"
          className="connect-mobile-bar__item connect-mobile-bar__item--whatsapp"
        >
          <ActionIcon name="whatsapp" />
          <span>WhatsApp</span>
        </a>
        <a
          href={`mailto:${CONNECT_CONTACT.salesEmail}?subject=Project%20enquiry`}
          className="connect-mobile-bar__item"
        >
          <ActionIcon name="mail" />
          <span>Email</span>
        </a>
      </nav>
    </main>
  );
}
