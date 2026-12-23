import { useState } from "react";
import { Link } from "react-router-dom";
import CardBadgeIcon, { type CardIconName } from "../../components/common/CardBadgeIcon";
import SeoHead from "../../components/SEO/SeoHead";
import { BRAND_NAME, PHONE_DISPLAY, SITE_URL } from "../../data/seoBrand";
import { siteUrl } from "../../data/services";
import "./HospitalityPage.scss";

type WorkflowTabId = "ordering" | "reviews" | "banquet";

interface WorkflowTab {
  id: WorkflowTabId;
  label: string;
  eyebrow: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  bullets: string[];
  previewHeader: string;
  previewBadge: string;
  previewRows: Array<{ label: string; value: string; note: string }>;
  previewFooter: string;
}

const WORKFLOW_TABS: WorkflowTab[] = [
  {
    id: "ordering",
    label: "QR Food Ordering & History",
    eyebrow: "For Restaurants, Cafes & Dining Rooms",
    title: "Scan at the table, order seamlessly, and maintain complete served food history.",
    summary:
      "Each dining table receives a unique QR standee. Walk-in or returning customers browse live menus on their phones, place orders directly to the kitchen, and access full served-food order history while booking future tables online.",
    image: "/assets/jervix-qr-ordering-table.jpg",
    imageAlt: "Restaurant guest scanning tabletop QR standee to order dishes and book a table",
    bullets: [
      "Unique Table QR standees auto-detect table number and live availability",
      "Real-time served food history per customer & repeat favorite dish recall",
      "Visited and new guests can book tables online and pre-order meals ahead",
    ],
    previewHeader: "Table 08 · Dine-In & Served History",
    previewBadge: "Served Log Active",
    previewRows: [
      {
        label: "Current Table Order #204",
        value: "Served · 14m",
        note: "Paneer Tikka Platter × 1, Garlic Naan × 3, Masala Chaas × 2",
      },
      {
        label: "Customer Visit History",
        value: "4 Visits Logged",
        note: "Preferred corner booth · Previous favorite dishes saved for quick reorder",
      },
      {
        label: "Upcoming Table Reservation",
        value: "Fri, 8:00 PM · 4 Guests",
        note: "Pre-booked online with starter platter ready upon arrival",
      },
    ],
    previewFooter: "Zero third-party marketplace commission · Full customer data ownership",
  },
  {
    id: "reviews",
    label: "QR Customer Review Page",
    eyebrow: "Reputation & Social Proof Engine",
    title: "Turn every satisfied dining or event guest into a verified public review on your own page.",
    summary:
      "Place custom-printed QR standees at tables, reception desks, and exit points. Customers scan in seconds to rate food, service, or hall arrangements—and approved reviews display beautifully on a dedicated public showcase page.",
    image: "/assets/jervix-banquet-reviews-hall.jpg",
    imageAlt: "Banquet reception desk tablet displaying customer reviews and scannable QR code card",
    bullets: [
      "Dedicated branded review submission & live public showcase webpage",
      "Tag feedback by food quality, hospitality staff, ambiance, and event setup",
      "Filter, approve, and feature verified customer stories right on your website",
    ],
    previewHeader: "Live Venue Review Showcase Page",
    previewBadge: "4.9 ★ Avg Rating",
    previewRows: [
      {
        label: "Ananya & Siddharth Verma · Reception",
        value: "5.0 ★",
        note: "\"Seamless hall coordination for 450 guests—decor, banquet catering, and timing were spotless.\"",
      },
      {
        label: "Rohan Mehta · Family Dinner (Table 05)",
        value: "5.0 ★",
        note: "\"Ordered directly via table QR without waiting and rebooked Sunday's table in 30 seconds.\"",
      },
      {
        label: "QR Capture Conversion",
        value: "3× More Reviews",
        note: "Instant 15-second scan flow vs multi-step external links",
      },
    ],
    previewFooter: "Custom review page hosted under your domain with shareable QR kit",
  },
  {
    id: "banquet",
    label: "Banquet & Community Halls",
    eyebrow: "Marriage Halls, Event Spaces & Catering",
    title: "Streamline hall availability calendars, catering packages, and post-event guest reviews.",
    summary:
      "Give families, corporate planners, and community organizers an effortless online page to inspect hall capacities, book event dates, select catering menus, and share post-function reviews via venue QR codes.",
    image: "/assets/jervix-hospitality-hero.jpg",
    imageAlt: "Upscale dining and banquet venue reception with digital booking tablet and QR standee",
    bullets: [
      "Hall capacity showcase, slot availability inquiry & event date reservation",
      "Custom catering menu builder paired with guest count estimates",
      "Post-event QR boards at exits to capture host and attendee feedback",
    ],
    previewHeader: "Grand Celebration Hall · Event Desk",
    previewBadge: "Date Inquiry Open",
    previewRows: [
      {
        label: "Main Banquet Hall · Capacity 600",
        value: "Available · Dec 28",
        note: "Includes stage lighting layout, valet desk & live vegetarian banquet menu",
      },
      {
        label: "Community Hall · Morning Slot",
        value: "Booked · Confirmed",
        note: "Pre-selected breakfast buffet & audio setup synced to operations log",
      },
      {
        label: "Host Feedback QR Dispatch",
        value: "Automated Post-Event",
        note: "Branded review card shared cleanly with event organizer & attendees",
      },
    ],
    previewFooter: "Built for banquet halls, community centers, resorts & caterers",
  },
];

const CORE_PILLARS: Array<{
  icon: CardIconName;
  title: string;
  description: string;
  accent: string;
}> = [
  {
    icon: "qr",
    title: "QR Review Capture & Live Showcase Page",
    description:
      "Receive print-ready QR codes for tables, billing counters, and hall exits connected directly to your custom customer review page—where every guest rating and feedback story is neatly displayed.",
    accent: "gold",
  },
  {
    icon: "utensils",
    title: "Table QR Food Ordering & Served History",
    description:
      "Customers scan the QR at their seat to order dishes seamlessly while your restaurant keeps a complete record of customer-wise served food history for faster service and repeat orders.",
    accent: "blue",
  },
  {
    icon: "calendar",
    title: "Online Table & Food Pre-Booking",
    description:
      "Visited and new customers can reserve preferred tables online anytime and optionally book their meal ahead—eliminating peak-hour wait friction and missed covers.",
    accent: "navy",
  },
  {
    icon: "building",
    title: "Banquet, Community Hall & Venue Tools",
    description:
      "Dedicated online showcases for marriage halls, community halls, caterers, and lounges covering slot availability, custom menu packages, guest inquiries, and post-event reviews.",
    accent: "teal",
  },
];

const VENUE_TYPES: Array<{
  icon: CardIconName;
  title: string;
  text: string;
}> = [
  {
    icon: "utensils",
    title: "Restaurants & Family Dining",
    text: "Table QR menus, kitchen order routing, served-food history tracking, and instant online table booking.",
  },
  {
    icon: "sparkles",
    title: "Banquet & Marriage Halls",
    text: "Hall photo galleries, date availability requests, catering package selection, and verified host reviews.",
  },
  {
    icon: "users",
    title: "Community & Cultural Halls",
    text: "Half-day and full-day hall booking requests, attendee QR feedback boards, and transparent scheduling.",
  },
  {
    icon: "star",
    title: "Cafes, Bakeries & Lounges",
    text: "Self-order counter/table QRs, instant dessert and beverage add-ons, plus Google-ready social proof pages.",
  },
  {
    icon: "bag",
    title: "Cloud Kitchens & Caterers",
    text: "Repeat corporate/family order logs, curated event menu builders, and WhatsApp-connected quote capture.",
  },
  {
    icon: "building",
    title: "Resorts & Boutique Hotels",
    text: "In-room dining QR ordering, poolside service requests, restaurant reservations, and stay feedback capture.",
  },
];

const LAUNCH_STEPS = [
  {
    step: "01",
    title: "Menu, Tables & Hall Mapping",
    text: "We organize your food menu, table count, banquet capacities, and branding guidelines.",
  },
  {
    step: "02",
    title: "Custom Pages & Branded QR Kit",
    text: "We build your ordering, table booking, and public review showcase pages with custom printable QR standees.",
  },
  {
    step: "03",
    title: "Served History & Live Dashboard",
    text: "Your staff tracks incoming food orders, served dish logs, table reservations, and hall inquiries in real time.",
  },
  {
    step: "04",
    title: "Continuous Growth & Repeat Visits",
    text: "Showcase fresh customer reviews automatically and welcome returning guests with effortless re-booking.",
  },
];

const FAQS = [
  {
    q: "Do customers need to download a mobile app to scan the QR code?",
    a: "No. Everything works instantaneously inside any smartphone browser (Android and iOS) as soon as a guest scans the table or reception QR standee.",
  },
  {
    q: "Can we display collected customer reviews publicly on our own webpage?",
    a: "Yes. We build a clean review capture form paired with a curated public testimonial showcase page on your domain, allowing you to feature verified customer feedback with full control.",
  },
  {
    q: "Does the system keep a history of food served to customers?",
    a: "Yes. Restaurant operators get an organized order and served-dish log linked by table and visiting customer details so repeat guests can quickly reorder favorites.",
  },
  {
    q: "Can we use this for both a restaurant dining room and a banquet or community hall?",
    a: "Absolutely. We tailor the platform so dining rooms get table QR ordering and seat reservations while banquet or community halls get event date inquiries, catering menus, and guest review pages.",
  },
];

export default function HospitalityPage() {
  const [activeTabId, setActiveTabId] = useState<WorkflowTabId>("ordering");
  const activeTab = WORKFLOW_TABS.find((t) => t.id === activeTabId) || WORKFLOW_TABS[0];

  const pageUrl = `${siteUrl}/hospitality`;
  const seoTitle =
    "QR Food Ordering, Customer Reviews & Table Booking for Restaurants & Banquet Halls | Jervix Technologies";
  const seoDescription =
    "Custom QR review collection pages, table QR food ordering with served-food history, online table booking, and event hall inquiry platforms for restaurants, banquet halls, and community halls across India.";

  return (
    <main className="hosp">
      <SeoHead
        title={seoTitle}
        description={seoDescription}
        canonicalUrl={pageUrl}
        ogImage={`${siteUrl}/assets/jervix-hospitality-hero.jpg`}
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Restaurant, Banquet & Community Hall QR Digital Platform",
            description: seoDescription,
            url: pageUrl,
            areaServed: "India",
            provider: {
              "@type": "Organization",
              name: BRAND_NAME,
              url: `${SITE_URL}/`,
              telephone: PHONE_DISPLAY,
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

      {/* HERO */}
      <section className="hosp-hero">
        <div className="hosp-hero__backdrop" aria-hidden="true">
          <img
            src="/assets/jervix-hospitality-hero.jpg"
            alt=""
            width={1344}
            height={756}
            loading="eager"
            decoding="async"
          />
          <span className="hosp-hero__scrim" />
        </div>

        <div className="hosp-shell">
          <div className="hosp-hero__content">
            <span className="hosp-pill">
              <span className="hosp-pill__dot" aria-hidden="true" />
              Restaurants · Banquet &amp; Community Halls
            </span>
            <h1>
              Smart QR Ordering, Reviews &amp;{" "}
              <span>Table Booking for Hospitality</span>
            </h1>
            <p>
              Equip your restaurant, banquet hall, or community hall with custom QR standees to capture and showcase customer reviews, let diners order food directly from their table with complete served-food history, and accept online table and event bookings.
            </p>
            <div className="hosp-hero__actions">
              <a href="#demo" className="hosp-btn hosp-btn--primary" data-request-demo>
                Request Custom Demo
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" />
                </svg>
              </a>
              <Link to="/connect" className="hosp-btn hosp-btn--ghost">
                Talk to Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CORE PILLARS */}
      <section className="hosp-section hosp-section--cream" aria-labelledby="hosp-pillars-heading">
        <div className="hosp-shell">
          <div className="hosp-section-head">
            <span className="hosp-eyebrow">What We Build</span>
            <h2 id="hosp-pillars-heading">
              Everything dining rooms and event halls need,{" "}
              <span>powered by one scannable QR system.</span>
            </h2>
            <p>
              Replace scattered paper registers and third-party commissions with a fast, branded web experience tailored to your menu, tables, and celebration spaces.
            </p>
          </div>

          <div className="hosp-pillars-grid">
            {CORE_PILLARS.map((pillar) => (
              <article className={`hosp-pillar-card hosp-pillar-card--${pillar.accent}`} key={pillar.title}>
                <span className="hosp-pillar-card__num">
                  <CardBadgeIcon name={pillar.icon} size={18} />
                </span>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE WORKFLOW SHOWCASE */}
      <section className="hosp-section" aria-labelledby="hosp-workflow-heading">
        <div className="hosp-shell">
          <div className="hosp-workflow-top">
            <div className="hosp-section-head hosp-section-head--compact">
              <span className="hosp-eyebrow">Interactive Experience</span>
              <h2 id="hosp-workflow-heading">
                See how guests interact{" "}
                <span>from scan to repeat visit.</span>
              </h2>
            </div>

            <div className="hosp-tabs" role="tablist" aria-label="Hospitality workflows">
              {WORKFLOW_TABS.map((tab) => {
                const isActive = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`hosp-tab${isActive ? " is-active" : ""}`}
                    onClick={() => setActiveTabId(tab.id)}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="hosp-showcase" role="tabpanel">
            <div className="hosp-showcase__visual">
              <div className="hosp-showcase__photo">
                <img src={activeTab.image} alt={activeTab.imageAlt} />
              </div>

              <div className="hosp-mock-panel" aria-label={activeTab.previewHeader}>
                <div className="hosp-mock-panel__head">
                  <strong>{activeTab.previewHeader}</strong>
                  <span>{activeTab.previewBadge}</span>
                </div>
                <div className="hosp-mock-panel__rows">
                  {activeTab.previewRows.map((row) => (
                    <div className="hosp-mock-panel__row" key={row.label}>
                      <div>
                        <strong>{row.label}</strong>
                        <p>{row.note}</p>
                      </div>
                      <span className="hosp-mock-panel__val">{row.value}</span>
                    </div>
                  ))}
                </div>
                <div className="hosp-mock-panel__foot">{activeTab.previewFooter}</div>
              </div>
            </div>

            <div className="hosp-showcase__copy">
              <span className="hosp-eyebrow">{activeTab.eyebrow}</span>
              <h3>{activeTab.title}</h3>
              <p>{activeTab.summary}</p>
              <ul className="hosp-check-list">
                {activeTab.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className="hosp-showcase__actions">
                <a href="#demo" className="hosp-btn hosp-btn--primary" data-request-demo>
                  Build This for My Venue
                </a>
                <Link to="/connect" className="hosp-btn hosp-btn--ghost">
                  Request Sample QR Flow
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VENUE TYPES WE WORK WITH */}
      <section className="hosp-section hosp-section--dark" aria-labelledby="hosp-venues-heading">
        <div className="hosp-shell">
          <div className="hosp-section-head hosp-section-head--light">
            <span className="hosp-eyebrow hosp-eyebrow--gold">Related Businesses</span>
            <h2 id="hosp-venues-heading">
              Tailored digital solutions across{" "}
              <span>dining, celebration &amp; event venues.</span>
            </h2>
            <p>
              Whether you operate a single neighborhood restaurant or manage multiple banquet halls, community venues, and catering kitchens, we craft workflows matching your exact operations.
            </p>
          </div>

          <div className="hosp-venues-grid">
            {VENUE_TYPES.map((venue) => (
              <article className="hosp-venue-card" key={venue.title}>
                <span className="hosp-venue-card__idx">
                  <CardBadgeIcon name={venue.icon} size={17} />
                </span>
                <h3>{venue.title}</h3>
                <p>{venue.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4-STEP ROLLOUT + FAQ */}
      <section className="hosp-section hosp-section--cream" aria-labelledby="hosp-rollout-heading">
        <div className="hosp-shell hosp-split-bottom">
          <div>
            <div className="hosp-section-head">
              <span className="hosp-eyebrow">Quick Venue Launch</span>
              <h2 id="hosp-rollout-heading">
                How we take your venue{" "}
                <span>live cleanly.</span>
              </h2>
            </div>

            <div className="hosp-steps-list">
              {LAUNCH_STEPS.map((item) => (
                <div className="hosp-step-item" key={item.step}>
                  <span className="hosp-step-item__num">{item.step}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hosp-faq-box">
            <span className="hosp-eyebrow">Common Questions</span>
            <h3>Venue Owner FAQs</h3>
            <div className="hosp-faq-list">
              {FAQS.map((faq) => (
                <article className="hosp-faq-item" key={faq.q}>
                  <h4>{faq.q}</h4>
                  <p>{faq.a}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LIGHT BOTTOM CTA */}
      <section className="hosp-cta">
        <div className="hosp-shell">
          <div className="hosp-cta__card">
            <div>
              <span className="hosp-eyebrow">Start Today</span>
              <h2>
                Launch QR ordering, customer reviews, and{" "}
                <span>online table booking for your venue.</span>
              </h2>
              <p>
                Share your menu, table count, or banquet hall requirements and our engineering team will prepare a tailored live walkthrough for your business.
              </p>
            </div>
            <div className="hosp-cta__actions">
              <a href="#demo" className="hosp-btn hosp-btn--primary" data-request-demo>
                Request Free Quote
              </a>
              <Link to="/services" className="hosp-btn hosp-btn--ghost">
                Explore All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
