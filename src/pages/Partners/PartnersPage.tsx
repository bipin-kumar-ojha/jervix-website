import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import CardBadgeIcon, { type CardIconName } from "../../components/common/CardBadgeIcon";
import SeoHead from "../../components/SEO/SeoHead";
import { siteUrl } from "../../data/services";
import {
  PARTNER_SERVICES,
  PARTNERSHIP_TYPES,
  submitPublicPartnerRegistration,
  type PartnershipType,
  type PublicPartnerSubmitResult,
} from "../../services/partnersApi";
import "./PartnersPage.scss";

const PARTNERSHIP_MODELS: Array<{
  type: PartnershipType;
  bestFor: string;
  headline: string;
  description: string;
  points: string[];
  icon: "layers" | "share" | "cpu";
  accent: "blue" | "gold" | "teal";
}> = [
  {
    type: "White-Label Delivery Partner",
    bestFor: "Best for digital & design agencies",
    headline: "Your brand in front, our engineers behind you.",
    description:
      "Take on bigger web, mobile, SaaS, and AI builds without growing payroll. We deliver under your name with strict confidentiality and ready-to-share progress.",
    points: [
      "NDA-protected execution under your brand",
      "Reliable weekly builds & demo links",
      "Partner-friendly wholesale project rates",
    ],
    icon: "layers",
    accent: "blue",
  },
  {
    type: "Referral Partner",
    bestFor: "Best for consultants, advisors & founders",
    headline: "Introduce clients you trust, earn transparent payouts.",
    description:
      "Know a business looking for reliable software, AI automation, or an app team? Introduce them to Jervix—we handle scoping, build, and launch while keeping you updated.",
    points: [
      "Clear commission structure on every closed project",
      "Zero project management burden on your calendar",
      "Full status transparency from intro to handover",
    ],
    icon: "share",
    accent: "gold",
  },
  {
    type: "Strategic Tech Partner",
    bestFor: "Best for SaaS teams & IT consultancies",
    headline: "Plug in specialized AI, cloud & product engineers.",
    description:
      "Co-build AI assistants, RAG knowledge systems, multi-tenant platforms, or dedicated software modules alongside your internal product or consulting team.",
    points: [
      "Fast onboarding with your Git, Slack & Jira",
      "Dedicated AI, React, Node.js & Mobile specialists",
      "Flexible monthly capacity or milestone pods",
    ],
    icon: "cpu",
    accent: "teal",
  },
];

const PARTNER_PILLARS: Array<{
  icon: CardIconName;
  title: string;
  description: string;
}> = [
  {
    icon: "shield",
    title: "Your Clients Stay Yours",
    description:
      "Every white-label engagement is protected by a mutual NDA—we never bypass or solicit your client relationships.",
  },
  {
    icon: "bolt",
    title: "Fast, Predictable Quotes",
    description:
      "Share a brief and receive clear scope, timeline, and partner pricing within 24 hours so you can pitch with confidence.",
  },
  {
    icon: "cpu",
    title: "Senior Engineering Breadth",
    description:
      "One dependable partner for AI & RAG systems, React/Next.js web apps, iOS/Android mobile apps, and scalable SaaS.",
  },
  {
    icon: "chat",
    title: "Easy Human Communication",
    description:
      "Direct WhatsApp, call, and email access to our engineering leads—no confusing ticket queues or communication delays.",
  },
];

const ONBOARDING_STEPS = [
  {
    step: "01",
    title: "Share Your Profile",
    caption: "2 minutes",
    description:
      "Introduce your organization, preferred partnership track, and the core engineering capabilities your clients demand.",
  },
  {
    step: "02",
    title: "Mutual NDA & Terms",
    caption: "Within 24 hours",
    description:
      "Our partner desk connects for a quick alignment call, signs our mutual NDA, and finalizes margins or commissions.",
  },
  {
    step: "03",
    title: "Kickoff Pilot Project",
    caption: "Ready to ship",
    description:
      "Meet your assigned engineering lead, set up your shared workspace, and deliver your first client project smoothly.",
  },
];

function ModelIcon({ kind }: { kind: "layers" | "share" | "cpu" }) {
  if (kind === "layers") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5" />
      </svg>
    );
  }
  if (kind === "share") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" rx="1" />
      <path d="M9 1v3m6-3v3M9 20v3m6-3v3M1 9h3m-3 6h3m16-6h3m-3 6h3" />
    </svg>
  );
}

export default function PartnersPage() {
  const [searchParams] = useSearchParams();
  const isWelcomePrefill = searchParams.get("welcome") === "1";

  const [companyName, setCompanyName] = useState(() => searchParams.get("company") || "");
  const [websiteUrl, setWebsiteUrl] = useState(() => searchParams.get("website") || "");
  const [contactName, setContactName] = useState(() => searchParams.get("contact") || "");
  const [role, setRole] = useState("");
  const [businessEmail, setBusinessEmail] = useState(() => searchParams.get("email") || "");
  const [whatsapp, setWhatsapp] = useState("");
  const [partnershipType, setPartnershipType] = useState<PartnershipType>(() => {
    const paramType = searchParams.get("type");
    return PARTNERSHIP_TYPES.includes(paramType as PartnershipType)
      ? (paramType as PartnershipType)
      : "White-Label Delivery Partner";
  });
  const [serviceInterests, setServiceInterests] = useState<string[]>(() => {
    const rawServices = searchParams.get("services");
    if (!rawServices) return [];
    return rawServices
      .split(",")
      .map((s) => s.trim())
      .filter((s) => (PARTNER_SERVICES as readonly string[]).includes(s));
  });
  const [notes, setNotes] = useState(() => {
    const terms = searchParams.get("terms");
    return terms ? `Approved Commercial Terms Reference: ${terms}` : "";
  });
  const [ndaAccepted, setNdaAccepted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorText, setErrorText] = useState("");
  const [submitResult, setSubmitResult] = useState<PublicPartnerSubmitResult | null>(null);

  useEffect(() => {
    if (isWelcomePrefill) {
      document.getElementById("partner-registration")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [isWelcomePrefill]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSelectModel = (modelType: PartnershipType) => {
    setPartnershipType(modelType);
    setSubmitResult(null);
    scrollToSection("partner-registration");
  };

  const toggleService = (service: string) => {
    setServiceInterests((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service]
    );
    if (errorText) setErrorText("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const cleanCompany = companyName.trim();
    const cleanWebsite = websiteUrl.trim();
    const cleanContact = contactName.trim();
    const cleanRole = role.trim();
    const cleanEmail = businessEmail.trim();
    const cleanWhatsapp = whatsapp.trim();

    if (
      !cleanCompany ||
      !cleanWebsite ||
      !cleanContact ||
      !cleanRole ||
      !cleanEmail ||
      !cleanWhatsapp
    ) {
      setErrorText("Please fill in all required company and contact details.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorText("Please enter a valid business email address.");
      return;
    }

    if (serviceInterests.length === 0) {
      setErrorText("Please select at least one service interest.");
      return;
    }

    if (!ndaAccepted) {
      setErrorText("Please accept the NDA & Confidentiality checkbox before submitting.");
      return;
    }

    setErrorText("");
    setSubmitting(true);

    try {
      const result = await submitPublicPartnerRegistration({
        companyName: cleanCompany,
        websiteUrl: cleanWebsite,
        contactName: cleanContact,
        role: cleanRole,
        businessEmail: cleanEmail,
        whatsapp: cleanWhatsapp,
        partnershipType,
        serviceInterests,
        notes: notes.trim(),
        ndaAccepted: true,
        status: "pending_review",
      });

      if (result.validationError) {
        setErrorText(result.validationError);
        return;
      }

      setSubmitResult(result);
      window.open(result.whatsappUrl, "_blank", "noopener,noreferrer");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitResult(null);
    setErrorText("");
    setCompanyName("");
    setWebsiteUrl("");
    setContactName("");
    setRole("");
    setBusinessEmail("");
    setWhatsapp("");
    setServiceInterests([]);
    setNotes("");
    setNdaAccepted(false);
  };

  return (
    <main className="partners-page">
      <SeoHead
        title="Partner with Jervix Technologies | White-Label, Referral & Tech Partnerships"
        description="Partner with Jervix Technologies for white-label delivery, referral commissions, and dedicated AI, Web, SaaS, and Mobile engineering support."
        canonicalUrl={`${siteUrl}/partners`}
        ogImage={`${siteUrl}/assets/logo.png`}
      />

      {/* 1. Executive Split Hero with Real Partner Photography */}
      <section className="partners-hero">
        <div className="partners-shell">
          <div className="partners-hero__grid">
            <div className="partners-hero__copy">
              <span className="partners-hero__pill">
                <span className="partners-hero__pill-dot" aria-hidden="true" />
                Jervix Partner Program
              </span>
              <h1>
                Partner with <span>Jervix Technologies</span>
              </h1>
              <p>
                Grow your agency or consulting revenue with reliable white-label delivery, fair
                referral partnerships, and dedicated AI, Web, SaaS, and Mobile engineering support
                you can trust in front of any client.
              </p>

              <div className="partners-hero__actions">
                <button
                  type="button"
                  className="partners-btn partners-btn--primary"
                  onClick={() => scrollToSection("partner-registration")}
                >
                  Initiate Partnership
                  <span aria-hidden="true">→</span>
                </button>
                <button
                  type="button"
                  className="partners-btn partners-btn--ghost-light"
                  onClick={() => scrollToSection("partner-models")}
                >
                  View Partnership Models
                </button>
              </div>

              <div className="partners-hero__metrics" aria-label="Partner program highlights">
                <div>
                  <strong>3 Flexible Models</strong>
                  <span>White-Label · Referral · Tech</span>
                </div>
                <div>
                  <strong>24-Hour Review</strong>
                  <span>Fast NDA &amp; scope response</span>
                </div>
                <div>
                  <strong>100% Confidential</strong>
                  <span>Your client brand stays protected</span>
                </div>
              </div>
            </div>

            <div className="partners-hero__visual">
              <div className="partners-hero__halo" aria-hidden="true" />
              <div className="partners-hero__bezel">
                <div className="partners-hero__bezel-bar" aria-hidden="true">
                  <div className="partners-hero__bezel-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="partners-hero__bezel-label">
                    Partner Growth · Confidential Delivery
                  </span>
                </div>
                <div className="partners-hero__frame">
                  <img
                    src="/assets/jervix-partnership-growth.jpg"
                    alt="Business partners collaborating with Jervix Technologies over project growth analytics"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              </div>

              <div className="partners-hero__float-badge">
                <span className="partners-hero__float-dot" aria-hidden="true" />
                <span>AI · Web · Mobile · SaaS Delivery Desk</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Why Partner With Us (Warm Visual + 4 Easy-to-Read Assurances) */}
      <section className="partners-section partners-why" aria-labelledby="why-partner-heading">
        <div className="partners-shell partners-why__grid">
          <div className="partners-why__media">
            <div className="partners-why__image-card">
              <img
                src="/assets/jervix-execution-delivery.png"
                alt="Jervix Technologies engineering pod reviewing software architecture and client milestones"
                loading="lazy"
              />
              <div className="partners-why__image-caption">
                <strong>Dedicated Delivery Pods</strong>
                <span>Experienced UI/UX, Full-Stack, AI, and QA engineers ready on call.</span>
              </div>
            </div>
          </div>

          <div className="partners-why__content">
            <header className="partners-section__head partners-section__head--left">
              <span className="partners-kicker">Why Teams Choose Jervix</span>
              <h2 id="why-partner-heading">
                Built to make every partner look <span>unstoppable</span>
              </h2>
              <p>
                Whether you run a design studio, marketing agency, or advisory practice, we act as
                an extension of your team—delivering clean work on schedule without extra overhead.
              </p>
            </header>

            <div className="partners-why__pillars">
              {PARTNER_PILLARS.map((pillar) => (
                <article className="partner-pillar" key={pillar.title}>
                  <span className="partner-pillar__num">
                    <CardBadgeIcon name={pillar.icon} size={17} />
                  </span>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. 3 Partnership Model Cards */}
      <section
        className="partners-section partners-models"
        id="partner-models"
        aria-labelledby="models-heading"
      >
        <div className="partners-shell">
          <header className="partners-section__head">
            <span className="partners-kicker">Partnership Models</span>
            <h2 id="models-heading">
              Pick the partnership that fits <span>your business</span>
            </h2>
            <p>
              Choose a partnership structure below to pre-configure your accreditation brief.
            </p>
          </header>

          <div className="partners-models__grid">
            {PARTNERSHIP_MODELS.map((model) => {
              const isSelected = partnershipType === model.type;
              return (
                <article
                  className={`partner-model-card partner-model-card--${model.accent}${
                    isSelected ? " is-selected" : ""
                  }`}
                  key={model.type}
                >
                  <div className="partner-model-card__top">
                    <span className="partner-model-card__icon">
                      <ModelIcon kind={model.icon} />
                    </span>
                    <span className="partner-model-card__badge">{model.bestFor}</span>
                  </div>
                  <h3>{model.type}</h3>
                  <p className="partner-model-card__tagline">{model.headline}</p>
                  <p className="partner-model-card__desc">{model.description}</p>
                  <ul className="partner-model-card__list">
                    {model.points.map((point) => (
                      <li key={point}>
                        <span aria-hidden="true">✓</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="partner-model-card__cta"
                    onClick={() => handleSelectModel(model.type)}
                  >
                    {isSelected ? "Selected Track · Proceed Below →" : "Choose This Track →"}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Simple 3-Step Onboarding Flow */}
      <section
        className="partners-section partners-flow"
        id="partner-process"
        aria-labelledby="flow-heading"
      >
        <div className="partners-shell">
          <header className="partners-section__head">
            <span className="partners-kicker">How Onboarding Works</span>
            <h2 id="flow-heading">
              Three simple steps to <span>get started</span>
            </h2>
            <p>No lengthy paperwork—just clear alignment from your first hello to pilot kickoff.</p>
          </header>

          <div className="partners-flow__grid">
            {ONBOARDING_STEPS.map((item) => (
              <article className="partner-step-card" key={item.step}>
                <div className="partner-step-card__head">
                  <span className="partner-step-card__badge">{item.step}</span>
                  <span className="partner-step-card__caption">{item.caption}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Partner Registration Form */}
      <section
        className="partners-section partners-register"
        id="partner-registration"
        aria-labelledby="register-heading"
      >
        <div className="partners-shell partners-register__grid">
          <aside className="partners-register__aside">
            <span className="partners-kicker">Partner Accreditation</span>
            <h2 id="register-heading">
              Begin your partner <span>evaluation</span>
            </h2>
            <p>
              Share your organization details to initiate NDA review and commercial onboarding.
              Every inquiry enters as <strong>Pending Review</strong> with immediate escalation to
              our partnerships desk.
            </p>

            <div className="partners-register__summary-box">
              <strong>What happens next:</strong>
              <ul>
                <li>Your organization profile is logged for confidential partner review.</li>
                <li>Our partnerships lead evaluates fit and prepares mutual NDA terms.</li>
                <li>We share structured partner pricing or referral commission schedules.</li>
              </ul>
            </div>

            <div className="partners-register__help-card">
              <span>Direct Partner Desk</span>
              <strong>Need to discuss an active client requirement today?</strong>
              <p>Reach us immediately on WhatsApp or business email for fast partner scoping.</p>
              <div className="partners-register__help-links">
                <a
                  href="https://wa.me/919507693321?text=Hi%20Jervix%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20partnership."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Partner Desk
                </a>
                <a href="mailto:info@jervix.com">info@jervix.com</a>
              </div>
            </div>
          </aside>

          <div className="partners-form-card">
            <div className="partners-form-card__header">
              <div>
                <span className="partners-form-card__eyebrow">Partner Brief</span>
                <h3>Organization &amp; Capabilities Dossier</h3>
                <p>Confidential intake for mutual NDA, pricing alignment, and delivery readiness.</p>
              </div>
              <span className="partners-form-card__badge">
                <span aria-hidden="true" />
                NDA Protected
              </span>
            </div>

            <div className="partners-form-card__body">
            {isWelcomePrefill && !submitResult && (
              <div className="partners-banner partners-banner--info" role="status">
                Details from your Jervix partner welcome link are pre-populated below. Review,
                confirm NDA consent, and proceed.
              </div>
            )}

            {submitResult ? (
              <div className="partners-confirmation" role="status">
                <span className="partners-confirmation__badge">Status: Pending Review</span>
                <h3>Partnership Inquiry Received, {contactName}</h3>
                <p>
                  We have logged <strong>{companyName}</strong> ({partnershipType})
                  {submitResult.savedToDatabase
                    ? " in our partner onboarding system with status pending_review."
                    : " and prepared your direct partner desk handoff."}
                </p>

                <div className="partners-confirmation__meta">
                  <div>
                    <span>Contact &amp; Email</span>
                    <strong>
                      {contactName} · {businessEmail}
                    </strong>
                  </div>
                  <div>
                    <span>Selected Capabilities</span>
                    <strong>{serviceInterests.join(", ")}</strong>
                  </div>
                  <div>
                    <span>Onboarding Status</span>
                    <strong>
                      {submitResult.webhookDispatched
                        ? "Saved & Partner Desk Notified"
                        : "Queued for Partner Desk Review"}
                    </strong>
                  </div>
                </div>

                <div className="partners-confirmation__actions">
                  <a
                    href={submitResult.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="partners-btn partners-btn--whatsapp"
                  >
                    Connect on WhatsApp
                  </a>
                  <button
                    type="button"
                    className="partners-btn partners-btn--secondary"
                    onClick={handleReset}
                  >
                    Register Another Organization
                  </button>
                </div>
              </div>
            ) : (
              <form className="partners-form" onSubmit={handleSubmit} noValidate>
                <div className="partners-form__group-label">01 · Organization &amp; Executive Contact</div>

                <div className="partners-form__row">
                  <div className="partners-field">
                    <label htmlFor="p-company">
                      Company Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="p-company"
                      type="text"
                      placeholder="e.g. Northbridge Digital"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="partners-field">
                    <label htmlFor="p-website">
                      Website URL <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="p-website"
                      type="url"
                      placeholder="https://yourcompany.com"
                      value={websiteUrl}
                      onChange={(e) => setWebsiteUrl(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="partners-form__row">
                  <div className="partners-field">
                    <label htmlFor="p-contact">
                      Contact Person Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="p-contact"
                      type="text"
                      placeholder="e.g. Priya Nair"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="partners-field">
                    <label htmlFor="p-role">
                      Your Role <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="p-role"
                      type="text"
                      placeholder="e.g. Founder / Delivery Head"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="partners-form__row">
                  <div className="partners-field">
                    <label htmlFor="p-email">
                      Business Email <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="p-email"
                      type="email"
                      placeholder="name@company.com"
                      value={businessEmail}
                      onChange={(e) => setBusinessEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="partners-field">
                    <label htmlFor="p-whatsapp">
                      WhatsApp Number <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="p-whatsapp"
                      type="tel"
                      placeholder="+91 98XXXXXXXX"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="partners-form__group-label">02 · Partnership Alignment</div>

                <div className="partners-field">
                  <label htmlFor="p-type">
                    Partnership Type <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="p-type"
                    value={partnershipType}
                    onChange={(e) => setPartnershipType(e.target.value as PartnershipType)}
                  >
                    {PARTNERSHIP_TYPES.map((typeOption) => (
                      <option key={typeOption} value={typeOption}>
                        {typeOption}
                      </option>
                    ))}
                  </select>
                </div>

                <fieldset className="partners-services-fieldset">
                  <legend>
                    Service Interest <span aria-hidden="true">*</span>{" "}
                    <small>(Click all services you want us to support)</small>
                  </legend>
                  <div className="partners-services-grid">
                    {PARTNER_SERVICES.map((service) => {
                      const checked = serviceInterests.includes(service);
                      return (
                        <label
                          key={service}
                          className={`partners-service-chip${checked ? " is-selected" : ""}`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleService(service)}
                          />
                          <span className="partners-service-chip__box" aria-hidden="true">
                            {checked ? "✓" : ""}
                          </span>
                          <span>{service}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="partners-field">
                  <label htmlFor="p-notes">
                    Notes <small>(Optional)</small>
                  </label>
                  <textarea
                    id="p-notes"
                    rows={3}
                    placeholder="Tell us about your typical projects, target clients, or any upcoming opportunity..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                <label className="partners-nda-check">
                  <input
                    type="checkbox"
                    checked={ndaAccepted}
                    onChange={(e) => {
                      setNdaAccepted(e.target.checked);
                      if (errorText) setErrorText("");
                    }}
                  />
                  <span>
                    I confirm that our shared business details and future client projects are
                    covered under mutual confidentiality &amp; NDA onboarding terms.{" "}
                    <span aria-hidden="true">*</span>
                  </span>
                </label>

                {errorText && (
                  <p className="partners-form__error" role="alert">
                    {errorText}
                  </p>
                )}

                <button
                  type="submit"
                  className="partners-btn partners-btn--submit"
                  disabled={submitting}
                >
                  {submitting ? "Registering Partner Brief..." : "Initiate Partnership Review →"}
                </button>
              </form>
            )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
