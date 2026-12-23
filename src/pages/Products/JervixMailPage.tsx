import { useState } from "react";
import { Link } from "react-router-dom";
import CardBadgeIcon, { type CardIconName } from "../../components/common/CardBadgeIcon";
import SeoHead from "../../components/SEO/SeoHead";
import { BRAND_NAME, SITE_URL } from "../../data/seoBrand";
import { siteUrl } from "../../data/services";
import "./JervixMailPage.scss";

type BusinessVerticalId =
  | "agencies"
  | "saas"
  | "hospitality"
  | "education"
  | "realestate"
  | "ecommerce";

interface BusinessVertical {
  id: BusinessVerticalId;
  icon: CardIconName;
  name: string;
  tagline: string;
  headline: string;
  summary: string;
  sampleGroups: string[];
  benefits: Array<{ title: string; detail: string }>;
  outcomeMetric: string;
  outcomeLabel: string;
}

const HIGHLIGHTS: Array<{
  icon: CardIconName;
  label: string;
  title: string;
  desc: string;
}> = [
  {
    icon: "template",
    label: "Templates",
    title: "Reusable Template Library",
    desc: "Craft clean HTML layouts once and launch campaigns repeatedly with consistent brand polish.",
  },
  {
    icon: "users",
    label: "Groups",
    title: "Segmented Contact Groups",
    desc: "Organize inquiries, active clients, and partners cleanly into dedicated mailing lists.",
  },
  {
    icon: "upload",
    label: "Contacts",
    title: "CSV Upload + Manual Add",
    desc: "Import bulk spreadsheets in seconds or type individual decision-makers manually anytime.",
  },
  {
    icon: "chart",
    label: "Analytics",
    title: "Personalized Group Delivery",
    desc: "Every email fills receiver name & business live while tracking opens, clicks, and bounces.",
  },
];

const BUSINESS_VERTICALS: BusinessVertical[] = [
  {
    id: "agencies",
    icon: "briefcase",
    name: "Agencies & Consultancies",
    tagline: "Pitch clients & nurture retainers cleanly",
    headline: "Turn cold prospects and warm referrals into booked discovery calls.",
    summary:
      "Digital agencies, IT firms, and business consultants use JervixMail to segment prospect lists by industry, send personalized proposals referencing each company name, and follow up automatically without losing context.",
    sampleGroups: ["Inbound Leads", "Retainer Clients", "Partner Network"],
    benefits: [
      {
        title: "Personalized pitches at scale",
        detail: "Address every founder and business by exact name inside reusable proposal templates.",
      },
      {
        title: "Instant CSV + event lead sync",
        detail: "Import expo spreadsheets or add manual walk-in contacts right after client meetings.",
      },
      {
        title: "Clear open & click intent tracking",
        detail: "See exactly which prospect opened your brief or clicked your booking link first.",
      },
    ],
    outcomeMetric: "3× Faster",
    outcomeLabel: "Follow-up turnaround on inbound & referral leads",
  },
  {
    id: "saas",
    icon: "cpu",
    name: "SaaS & Tech Startups",
    tagline: "Onboard trials & ship release updates",
    headline: "Guide trial signups and keep active organizations engaged effortlessly.",
    summary:
      "Product teams use JervixMail to welcome new signups, announce feature releases, and re-engage inactive workspaces—using structured customer groups and clean HTML release digests.",
    sampleGroups: ["Free Trial Users", "Active Workspaces", "Product Waitlist"],
    benefits: [
      {
        title: "Workspace-personalized onboarding",
        detail: "Welcome every new user with their name and organization woven directly into the email.",
      },
      {
        title: "Targeted release announcements",
        detail: "Notify specific user segments when new integrations or modules go live.",
      },
      {
        title: "Live bounce & engagement health",
        detail: "Spot unverified emails early and measure real product announcement click-throughs.",
      },
    ],
    outcomeMetric: "Unified",
    outcomeLabel: "Trial onboarding, release notes & customer retention in one place",
  },
  {
    id: "hospitality",
    icon: "utensils",
    name: "Restaurants, Banquets & Events",
    tagline: "Fill dining tables & seasonal bookings",
    headline: "Turn past diners and event inquiries into repeat celebrations.",
    summary:
      "Restaurants, cafes, resorts, and banquet halls maintain guest groups built from table visits and booking inquiries—sending festive menus, anniversary invites, and corporate event packages.",
    sampleGroups: ["Dine-In Guests", "Corporate Banquet Leads", "Festive VIPs"],
    benefits: [
      {
        title: "Personal festive & menu invitations",
        detail: "Send warm, branded table offers personalized with each guest's name automatically.",
      },
      {
        title: "Zero manual spreadsheet chaos",
        detail: "Sync exported POS or booking lists via CSV and add corporate hosts manually.",
      },
      {
        title: "Direct bookings without commissions",
        detail: "Bring guests back directly to your venue instead of paying third-party aggregators.",
      },
    ],
    outcomeMetric: "Direct ROI",
    outcomeLabel: "Higher repeat table visits & off-peak event hall inquiries",
  },
  {
    id: "education",
    icon: "graduation",
    name: "Coaching, EdTech & Institutes",
    tagline: "Manage batches, webinars & admissions",
    headline: "Keep students, parents, and webinar leads informed on every deadline.",
    summary:
      "Training academies, colleges, and online educators organize batch lists and admission leads into clean groups for orientation schedules, workshop reminders, and scholarship alerts.",
    sampleGroups: ["2026 Admissions", "Webinar Registrants", "Enrolled Batches"],
    benefits: [
      {
        title: "Batch-wise group communication",
        detail: "Send timetable updates or workshop links exclusively to the exact student group.",
      },
      {
        title: "Clean, readable alert templates",
        detail: "Deliver clear instructions that render crisply on mobile phones and desktops alike.",
      },
      {
        title: "Measurable seat-booking clicks",
        detail: "Monitor registration link clicks and follow up promptly with undecided applicants.",
      },
    ],
    outcomeMetric: "Zero Confusion",
    outcomeLabel: "Clean batch outreach from inquiry to enrollment confirmation",
  },
  {
    id: "realestate",
    icon: "building",
    name: "Real Estate & Property Teams",
    tagline: "Share site launches & investor briefs",
    headline: "Deliver project brochures and site-visit invites tailored to buyers.",
    summary:
      "Builders, channel partners, and property advisors segment residential buyers and commercial investors—sharing launch alerts, floor-plan highlights, and private viewing invitations.",
    sampleGroups: ["Commercial Investors", "Residential Buyers", "Broker Network"],
    benefits: [
      {
        title: "Investor-specific project updates",
        detail: "Highlight RERA milestones, possession timelines, and pricing updates per buyer group.",
      },
      {
        title: "Fast broker & inquiry list imports",
        detail: "Upload property portal lead exports cleanly and keep hot buyers separated.",
      },
      {
        title: "Real-time buyer interest signals",
        detail: "Identify high-intent contacts who repeatedly open brochures and floor plans.",
      },
    ],
    outcomeMetric: "Higher Intent",
    outcomeLabel: "Pinpoint serious buyers opening project & site-visit emails",
  },
  {
    id: "ecommerce",
    icon: "bag",
    name: "E-Commerce & D2C Brands",
    tagline: "Drive seasonal launches & VIP restocks",
    headline: "Convert one-time shoppers into loyal repeat buyers with zero list lock-in.",
    summary:
      "Growing D2C brands and retail stores export customer CSVs or collect VIP signups to launch festive collections, restock alerts, and loyalty passes directly from JervixMail.",
    sampleGroups: ["Repeat Shoppers", "Cart & Catalog Leads", "Wholesale Buyers"],
    benefits: [
      {
        title: "Restock & festive offer drops",
        detail: "Send curated lookbooks and timed discounts across targeted buyer groups cleanly.",
      },
      {
        title: "No inflated per-contact SaaS tiers",
        detail: "Scale your subscriber groups without paying steep external marketing tool markups.",
      },
      {
        title: "Track real store click-throughs",
        detail: "Measure campaign opens and storefront link clicks right inside Delivery History.",
      },
    ],
    outcomeMetric: "Repeat Sales",
    outcomeLabel: "Own your customer list and boost seasonal storefront traffic",
  },
];

const OFFER_FEATURES = [
  "Create & store unlimited custom HTML & rich email templates",
  "Build segmented contact groups for leads, clients & partners",
  "Import bulk CSV contact lists or add individual contacts manually",
  "Send bulk emails by group with receiver name & business auto-merge",
  "Track delivered, opened, clicked & bounce status in real time",
  "Full workspace access with priority setup & onboarding support",
];

const CAPABILITIES = [
  {
    icon: "/assets/jervix-icon/task-management-icon.png",
    tone: "blue",
    title: "Create & Manage Template Library",
    description:
      "Author clean, inbox-friendly HTML templates inside JervixMail, organize reusable layouts, and preview before every group send.",
  },
  {
    icon: "/assets/jervix-icon/structure-icon.png",
    tone: "teal",
    title: "Organize Targeted Contact Groups",
    description:
      "Create dedicated contact groups by industry, campaign wave, or customer lifecycle stage so every dispatch reaches the right audience.",
  },
  {
    icon: "/assets/jervix-icon/reporting-icon.png",
    tone: "gold",
    title: "Instant CSV Spreadsheet Import",
    description:
      "Upload CSV files with contact name, email, and business columns—JervixMail parses, validates, deduplicates, and populates your group automatically.",
  },
  {
    icon: "/assets/jervix-icon/onboarding-icon.png",
    tone: "navy",
    title: "Quick Manual Contact Addition",
    description:
      "Add single decision-makers or walk-in leads manually inside any group right away without formatting a spreadsheet.",
  },
  {
    icon: "/assets/mega-icons/marketing-color.svg",
    tone: "blue",
    title: "Bulk Email Dispatch by Group",
    description:
      "Pick a contact group, pair it with any saved template, verify total recipients, and trigger personalized bulk delivery in one click.",
  },
  {
    icon: "/assets/workflow-icons/build-color.svg",
    tone: "teal",
    title: "Real-Time Delivery & Open Analytics",
    description:
      "Monitor targeted counts, inbox delivery rate, unique opens, link clicks, and bounce status live from your Delivery History workspace.",
  },
];

const WORKFLOW_STEPS = [
  {
    num: "01",
    title: "Create a contact group",
    desc: "Set up audience segments like Inbound Leads, Active Clients, or VIP Event Guests.",
  },
  {
    num: "02",
    title: "Import CSV or add contacts manually",
    desc: "Bulk-upload contact CSV sheets or enter individual receiver names, emails, and business names directly.",
  },
  {
    num: "03",
    title: "Pick a template with auto-merge",
    desc: "Select any saved layout from your Template Library with {{name}} and {{business_name}} fields connected.",
  },
  {
    num: "04",
    title: "Dispatch & track live analytics",
    desc: "Send bulk group emails where every recipient sees their own name & company, then review opens and clicks live.",
  },
];

const FAQS = [
  {
    q: "How does automatic receiver name and business personalization work?",
    a: "Every contact imported from CSV or added manually stores a receiver name and business name. Any template in JervixMail binds {{name}} and {{business_name}}, replacing them uniquely for every recipient in your selected group.",
  },
  {
    q: "Which businesses get the most value from JervixMail?",
    a: "Agencies, SaaS startups, restaurants & banquet venues, coaching institutes, real estate advisors, and D2C/retail brands—any business sending structured group updates, proposals, offers, or client follow-ups.",
  },
  {
    q: "Can we combine CSV uploads and manually added contacts in the same group?",
    a: "Yes. You can bulk-import a spreadsheet into a group and continue adding individual contacts manually anytime without overwriting existing members.",
  },
  {
    q: "How does the ₹499/month Year-End Offer work?",
    a: "Teams activating on or before 31st December receive full JervixMail workspace access at ₹499/month. After 31st December, the standard subscription rate becomes ₹1,499/month.",
  },
  {
    q: "What delivery insights are included after sending a bulk campaign?",
    a: "Your Delivery History dashboard tracks total targeted contacts, delivered counts, unique opens, link clicks, bounces, and trend charts across dates.",
  },
];

export default function JervixMailPage() {
  const [activeBusinessId, setActiveBusinessId] =
    useState<BusinessVerticalId>("agencies");
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  const activeBusiness =
    BUSINESS_VERTICALS.find((item) => item.id === activeBusinessId) ||
    BUSINESS_VERTICALS[0];

  const pageUrl = `${siteUrl}/products/jervixmail`;
  const seoTitle =
    "JervixMail | Dynamic Email Templates, Contact Groups, CSV Import & Personalized Bulk Email";
  const seoDescription =
    "JervixMail helps agencies, SaaS startups, hospitality venues, educators, real estate, and D2C brands create email templates, manage contact groups via CSV or manual entry, and send personalized bulk emails. Year-End Offer: ₹499/month till 31st December.";
  const pageOgImage = `${siteUrl}/assets/jervixMail.png`;
  const offerWhatsAppUrl =
    "https://wa.me/919507693321?text=" +
    encodeURIComponent(
      "Hi Jervix Technologies, I would like to claim the JervixMail Year-End Offer (₹499/month till 31st December).",
    );

  return (
    <main className="jmail">
      <SeoHead
        title={seoTitle}
        description={seoDescription}
        canonicalUrl={pageUrl}
        ogImage={pageOgImage}
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "JervixMail",
            url: pageUrl,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            description: seoDescription,
            offers: {
              "@type": "Offer",
              price: "499",
              priceCurrency: "INR",
              priceValidUntil: "2026-12-31",
            },
            publisher: {
              "@type": "Organization",
              name: BRAND_NAME,
              url: `${SITE_URL}/`,
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.a,
              },
            })),
          },
        ]}
      />

      {/* 1. HERO */}
      <section className="jmail-hero">
        <div className="jmail-hero__backdrop" aria-hidden="true">
          <img
            src="/assets/jervixmail-hero.jpg"
            alt=""
            width={1344}
            height={756}
            loading="eager"
            decoding="async"
          />
          <span className="jmail-hero__scrim" />
        </div>

        <div className="jmail-shell">
          <div className="jmail-hero__content">
            <span className="jmail-pill">
              <span className="jmail-pill__dot" aria-hidden="true" />
              Jervix Product Suite · JervixMail
            </span>
            <h1>
              JervixMail: <span>Personalized Group Email Studio</span>
            </h1>
            <p>
              Create reusable email templates, build segmented contact groups through CSV import or manual entry, and send bulk campaigns where every recipient sees their own name and business automatically.
            </p>

            <div className="jmail-hero__actions">
              <a
                href="#demo"
                className="jmail-btn jmail-btn--primary"
                data-product-enquiry="true"
                data-product-name="JervixMail"
              >
                Request JervixMail Demo
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" />
                </svg>
              </a>
              <a href="#year-end-offer" className="jmail-btn jmail-btn--ghost">
                Claim ₹499/mo Year-End Offer
              </a>
            </div>

            <div className="jmail-hero__highlights" aria-label="Core modules">
              <span>Template Library</span>
              <span>Contact Groups</span>
              <span>CSV Import &amp; Manual Add</span>
              <span>Live Delivery Analytics</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SEAMLESS ARCHITECTURAL PILLAR STRIP (NO BORDERED CARDS) */}
      <section className="jmail-pillars-band">
        <div className="jmail-shell">
          <div className="jmail-pillars-strip">
            {HIGHLIGHTS.map((item) => (
              <div className="jmail-pillar-col" key={item.label}>
                <div className="jmail-pillar-col__top">
                  <span className="jmail-pillar-col__num">
                    <CardBadgeIcon name={item.icon} size={16} />
                  </span>
                  <span className="jmail-pillar-col__tag">{item.label}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. REAL CONSOLE DASHBOARD SHOWCASE (BORDERLESS FLOATING PRESENTATION) */}
      <section className="jmail-section jmail-section--white">
        <div className="jmail-shell">
          <div className="jmail-section-head">
            <span className="jmail-eyebrow">Live Workspace Overview</span>
            <h2>
              Inside the <span>JervixMail Dashboard</span>
            </h2>
            <p>
              Manage Contacts &amp; Leads, Client Follow-Ups, Campaign Studio, Create Template, Template Library, and real-time Delivery History &amp; Analytics from one unified interface.
            </p>
          </div>

          <div className="jmail-dashboard-showcase">
            <div className="jmail-dashboard-showcase__chrome">
              <div className="jmail-dashboard-showcase__dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="jmail-dashboard-showcase__url">
                JervixMail Workspace · Delivery History &amp; Campaign Studio
              </span>
              <span className="jmail-dashboard-showcase__pill">Live Analytics</span>
            </div>
            <div className="jmail-dashboard-showcase__frame">
              <img
                src="/assets/jervixMail.png"
                alt="JervixMail Dashboard showing Workspace navigation, Contacts & Leads, Campaign Studio, Template Library, and Delivery History analytics"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div className="jmail-console-highlights">
            <div className="jmail-console-highlight">
              <span className="jmail-console-highlight__dot jmail-console-highlight__dot--blue" />
              <div>
                <strong>Contacts &amp; Follow-Ups</strong>
                <span>Import CSV spreadsheets, segment groups, and add contacts manually</span>
              </div>
            </div>
            <div className="jmail-console-highlight">
              <span className="jmail-console-highlight__dot jmail-console-highlight__dot--gold" />
              <div>
                <strong>Template Studio &amp; Library</strong>
                <span>Author dynamic templates and store reusable campaign layouts</span>
              </div>
            </div>
            <div className="jmail-console-highlight">
              <span className="jmail-console-highlight__dot jmail-console-highlight__dot--teal" />
              <div>
                <strong>Delivery History &amp; Analytics</strong>
                <span>Track delivered, opened, clicked, and bounced counts live</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHO CAN USE JERVIXMAIL & BUSINESS BENEFITS (BORDERLESS INTERACTIVE SHOWCASE) */}
      <section className="jmail-section jmail-section--cream" id="business-use-cases">
        <div className="jmail-shell">
          <div className="jmail-section-head">
            <span className="jmail-eyebrow">Industries &amp; Use Cases</span>
            <h2>
              Built for teams across industries that rely on{" "}
              <span>clear, personal outreach.</span>
            </h2>
            <p>
              Select a business type to explore how organizations organize contact groups, reuse templates, and unlock measurable benefits with JervixMail.
            </p>
          </div>

          <div className="jmail-verticals-stage">
            <div
              className="jmail-verticals-nav"
              role="tablist"
              aria-label="Business categories"
            >
              {BUSINESS_VERTICALS.map((vertical) => {
                const isActive = vertical.id === activeBusiness.id;
                return (
                  <button
                    key={vertical.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`jmail-vertical-tab${isActive ? " is-active" : ""}`}
                    onClick={() => setActiveBusinessId(vertical.id)}
                  >
                    <span className="jmail-vertical-tab__num">
                      <CardBadgeIcon name={vertical.icon} size={17} />
                    </span>
                    <span className="jmail-vertical-tab__text">
                      <strong>{vertical.name}</strong>
                      <small>{vertical.tagline}</small>
                    </span>
                    <span className="jmail-vertical-tab__arrow" aria-hidden="true">
                      →
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="jmail-vertical-spotlight" aria-live="polite">
              <div className="jmail-vertical-spotlight__top">
                <div>
                  <span className="jmail-vertical-spotlight__kicker">
                    {activeBusiness.name}
                  </span>
                  <h3>{activeBusiness.headline}</h3>
                </div>
                <div className="jmail-vertical-outcome">
                  <strong>{activeBusiness.outcomeMetric}</strong>
                  <span>{activeBusiness.outcomeLabel}</span>
                </div>
              </div>

              <p className="jmail-vertical-spotlight__summary">
                {activeBusiness.summary}
              </p>

              <div className="jmail-vertical-groups">
                <span>Typical Contact Groups:</span>
                <div className="jmail-vertical-groups__chips">
                  {activeBusiness.sampleGroups.map((group) => (
                    <span key={group}>{group}</span>
                  ))}
                </div>
              </div>

              <div className="jmail-vertical-benefits">
                {activeBusiness.benefits.map((benefit) => (
                  <div className="jmail-vertical-benefit" key={benefit.title}>
                    <span className="jmail-vertical-benefit__idx">
                      <CardBadgeIcon name="check" size={15} />
                    </span>
                    <div>
                      <strong>{benefit.title}</strong>
                      <p>{benefit.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. YEAR-END OFFER SECTION (BORDERLESS FLOATING PREMIUM LAYOUT) */}
      <section className="jmail-section jmail-section--tinted" id="year-end-offer">
        <div className="jmail-shell">
          <div className="jmail-offer-shell">
            {/* LEFT OFFER NARRATIVE */}
            <div className="jmail-offer-copy">
              <span className="jmail-offer-badge">
                <span className="jmail-offer-badge__dot" aria-hidden="true" />
                Year-End Offer · Valid Till 31st December
              </span>

              <h2>
                Get complete JervixMail access at{" "}
                <span>₹499/month till 31st December.</span>
              </h2>

              <p>
                Activate your JervixMail workspace before 31st December at our special Year-End introductory price of{" "}
                <strong>₹499/month</strong>. Standard pricing applies after 31st December at{" "}
                <strong>₹1,499/month</strong>—saving your business{" "}
                <strong>₹1,000 every month</strong>.
              </p>

              <div className="jmail-offer-timeline" aria-label="Pricing window">
                <div className="jmail-offer-window jmail-offer-window--active">
                  <span className="jmail-offer-window__tag">Till 31st Dec</span>
                  <strong>₹499 / month</strong>
                  <small>Year-End Priority Access Rate</small>
                </div>
                <div className="jmail-offer-window">
                  <span className="jmail-offer-window__tag">After 31st Dec</span>
                  <strong>₹1,499 / month</strong>
                  <small>Regular Subscription Rate</small>
                </div>
              </div>

              <ul className="jmail-offer-checklist">
                {OFFER_FEATURES.map((item) => (
                  <li key={item}>
                    <span className="jmail-offer-check" aria-hidden="true">
                      <svg viewBox="0 0 16 16">
                        <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* RIGHT BORDERLESS FLOATING PRICING CARD */}
            <div className="jmail-offer-card">
              <div className="jmail-offer-card__ribbon">
                <span>Save ₹1,000 / mo</span>
                <small>Ends 31st Dec</small>
              </div>

              <div className="jmail-offer-card__body">
                <span className="jmail-offer-card__plan">
                  JervixMail · Full Workspace Plan
                </span>

                <div className="jmail-offer-price">
                  <span className="jmail-offer-price__was">₹1,499</span>
                  <div className="jmail-offer-price__now">
                    <strong>₹499</strong>
                    <span>/ month</span>
                  </div>
                </div>

                <p className="jmail-offer-price-note">
                  Available till <strong>31st December</strong> · Standard rate becomes{" "}
                  <strong>₹1,499/month</strong> after 31st Dec.
                </p>

                <div className="jmail-offer-highlights">
                  <div>
                    <strong>Templates</strong>
                    <span>Custom Library</span>
                  </div>
                  <div>
                    <strong>Groups</strong>
                    <span>CSV + Manual</span>
                  </div>
                  <div>
                    <strong>Tracking</strong>
                    <span>Live Analytics</span>
                  </div>
                </div>

                <div className="jmail-offer-card__actions">
                  <a
                    href="#demo"
                    className="jmail-btn jmail-btn--primary jmail-offer-card__cta"
                    data-product-enquiry="true"
                    data-product-name="JervixMail"
                  >
                    Claim ₹499/mo Offer Now
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" />
                    </svg>
                  </a>
                  <a
                    href={offerWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="jmail-btn jmail-btn--ghost jmail-offer-card__cta"
                  >
                    Book on WhatsApp
                  </a>
                </div>

                <span className="jmail-offer-card__foot">
                  Quick activation · GST invoice provided · Dedicated onboarding support
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BORDERLESS CAPABILITIES SHOWCASE */}
      <section className="jmail-section jmail-section--white">
        <div className="jmail-shell">
          <div className="jmail-section-head">
            <span className="jmail-eyebrow">Full Platform Capabilities</span>
            <h2>
              Everything required to{" "}
              <span>organize contacts and send with precision.</span>
            </h2>
            <p>
              Built for teams that want complete ownership over reusable email templates, audience groups, CSV imports, and real-time delivery insights.
            </p>
          </div>

          <div className="jmail-caps-grid">
            {CAPABILITIES.map((feature) => (
              <article
                className={`jmail-cap-tile jmail-cap-tile--${feature.tone}`}
                key={feature.title}
              >
                <div className="jmail-cap-tile__top">
                  <span className="jmail-cap-tile__icon">
                    <img src={feature.icon} alt="" />
                  </span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONNECTED TIMELINE + EXPANDABLE FAQ ACCORDION (NO BORDERED BOXES) */}
      <section className="jmail-section jmail-section--cream">
        <div className="jmail-shell">
          <div className="jmail-split-grid">
            <div>
              <div className="jmail-section-head">
                <span className="jmail-eyebrow">4-Step Campaign Flow</span>
                <h2>
                  From contact list to personalized{" "}
                  <span>group send in minutes.</span>
                </h2>
              </div>

              <div className="jmail-timeline">
                {WORKFLOW_STEPS.map((step) => (
                  <div className="jmail-timeline__item" key={step.num}>
                    <span className="jmail-timeline__marker">{step.num}</span>
                    <div className="jmail-timeline__content">
                      <h3>{step.title}</h3>
                      <p>{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="jmail-faq-panel">
              <span className="jmail-eyebrow">Common Questions</span>
              <h3>JervixMail Answers</h3>
              <div className="jmail-faq-accordion">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      className={`jmail-faq-entry${isOpen ? " is-open" : ""}`}
                      key={item.q}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      >
                        <span>{item.q}</span>
                        <i aria-hidden="true">{isOpen ? "−" : "+"}</i>
                      </button>
                      {isOpen && <p>{item.a}</p>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. LIGHT SEAMLESS CTA BANNER */}
      <section className="jmail-cta">
        <div className="jmail-shell">
          <div className="jmail-cta__banner">
            <div>
              <span className="jmail-eyebrow">Year-End Access · ₹499/mo</span>
              <h2>
                Launch dynamic, group-personalized{" "}
                <span>email campaigns today.</span>
              </h2>
              <p>
                Lock in ₹499/month JervixMail access before 31st December (₹1,499/month after 31st Dec) with reusable templates, contact groups, CSV uploads, and real-time analytics.
              </p>
            </div>
            <div className="jmail-cta__actions">
              <a
                href="#demo"
                className="jmail-btn jmail-btn--primary"
                data-product-enquiry="true"
                data-product-name="JervixMail"
              >
                Claim ₹499/mo Access
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" />
                </svg>
              </a>
              <Link to="/solutions" className="jmail-btn jmail-btn--ghost">
                Explore JervixOne
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
