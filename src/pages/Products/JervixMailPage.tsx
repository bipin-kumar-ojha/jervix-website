import { useState } from "react";
import { Link } from "react-router-dom";
import SeoHead from "../../components/SEO/SeoHead";
import { BRAND_NAME, SITE_URL } from "../../data/seoBrand";
import { siteUrl } from "../../data/services";
import "./JervixMailPage.scss";

type GroupId = "enterprise" | "retail" | "partners";
type TemplateId = "launch" | "offer" | "outreach";

interface SampleGroup {
  id: GroupId;
  label: string;
  countLabel: string;
  importMix: string;
  defaultReceiver: string;
  defaultBusiness: string;
  offerContext: string;
}

interface DynamicTemplateMeta {
  id: TemplateId;
  name: string;
  subtitle: string;
  subjectPrefix: string;
  layoutBadge: string;
}

const SAMPLE_GROUPS: SampleGroup[] = [
  {
    id: "enterprise",
    label: "Enterprise Leads",
    countLabel: "148 Contacts",
    importMix: "CSV Batch + Manual VIPs",
    defaultReceiver: "Operations Director",
    defaultBusiness: "Northbridge Logistics",
    offerContext:
      "streamlining internal workflows, automated reporting, and cloud delivery across your business divisions.",
  },
  {
    id: "retail",
    label: "Hospitality & Retail",
    countLabel: "92 Contacts",
    importMix: "Spreadsheet Import",
    defaultReceiver: "Managing Partner",
    defaultBusiness: "Emerald Courtyard",
    offerContext:
      "increasing direct guest bookings, digital customer reviews, and repeat engagement without marketplace fees.",
  },
  {
    id: "partners",
    label: "Channel Partners",
    countLabel: "64 Contacts",
    importMix: "Direct Onboarding",
    defaultReceiver: "Partnership Lead",
    defaultBusiness: "Beacon Advisory Group",
    offerContext:
      "delivering white-label AI, web, and multi-tenant SaaS builds smoothly under your agency brand.",
  },
];

const DYNAMIC_TEMPLATES: DynamicTemplateMeta[] = [
  {
    id: "launch",
    name: "Product Launch Showcase",
    subtitle: "Feature grid & release hero",
    subjectPrefix: "New Engineering & Automation Brief for",
    layoutBadge: "Template 01 · Split Launch Layout",
  },
  {
    id: "offer",
    name: "Promotional Offer Pass",
    subtitle: "High-conversion voucher & perks",
    subjectPrefix: "Priority Business Pass Reserved for",
    layoutBadge: "Template 02 · Campaign Pass Layout",
  },
  {
    id: "outreach",
    name: "Executive Partner Brief",
    subtitle: "Editorial letter & milestone table",
    subjectPrefix: "Partnership Proposal —",
    layoutBadge: "Template 03 · Executive Brief Layout",
  },
];

const HIGHLIGHTS = [
  {
    label: "Templates",
    title: "Multi-Layout Studio",
    desc: "Build and save distinct reusable HTML templates for launches, offers, and follow-ups.",
  },
  {
    label: "Groups",
    title: "Segmented Audience Lists",
    desc: "Create dedicated contact groups for clients, partners, event leads, or product subscribers.",
  },
  {
    label: "Contacts",
    title: "CSV Import + Manual Add",
    desc: "Upload bulk spreadsheets cleanly or add individual decision-makers manually in seconds.",
  },
  {
    label: "Personalization",
    title: "Receiver & Business Merge",
    desc: "Every email sent to a group dynamically fills each recipient's name and business into the template.",
  },
];

const CAPABILITIES = [
  {
    icon: "/assets/jervix-icon/task-management-icon.png",
    title: "Create Multiple Reusable Templates",
    description:
      "Design product launches, promotional offer passes, newsletters, and formal follow-up layouts inside JervixMail with clean HTML structure.",
  },
  {
    icon: "/assets/jervix-icon/structure-icon.png",
    title: "Create Targeted Contact Groups",
    description:
      "Organize contacts cleanly by industry, sales stage, partner tier, or campaign wave so outreach teams always message the right audience.",
  },
  {
    icon: "/assets/jervix-icon/reporting-icon.png",
    title: "Instant CSV Contact Import",
    description:
      "Upload customer spreadsheets with name, email, and business name columns—JervixMail parses, validates, deduplicates, and assigns contacts straight into groups.",
  },
  {
    icon: "/assets/jervix-icon/onboarding-icon.png",
    title: "Manual Single-Contact Addition",
    description:
      "Need to add a new decision-maker met at an event or an inbound phone lead? Add individual contacts manually to any group without formatting a CSV.",
  },
  {
    icon: "/assets/mega-icons/marketing-color.svg",
    title: "One-Click Bulk Send by Group",
    description:
      "Select a contact group, attach any saved template, verify batch totals, and trigger bulk delivery with per-recipient delivery status tracking.",
  },
  {
    icon: "/assets/workflow-icons/build-color.svg",
    title: "Dynamic Templates with Auto-Merge",
    description:
      "Every template automatically binds {{name}} and {{business_name}} per contact—delivering individualized emails across an entire group effortlessly.",
  },
];

const WORKFLOW_STEPS = [
  {
    num: "01",
    title: "Create an audience group",
    desc: "Set up organized segments like Enterprise Leads, Hospitality Venues, or Channel Partners inside JervixMail.",
  },
  {
    num: "02",
    title: "Import CSV or add contacts manually",
    desc: "Upload structured CSV files in bulk or type individual contact details—name, email, and business—right into any group.",
  },
  {
    num: "03",
    title: "Choose from your dynamic templates",
    desc: "Pick the exact campaign template layout you want—Launch Showcase, Promotional Offer, or Executive Brief—with dynamic personalization enabled.",
  },
  {
    num: "04",
    title: "Send bulk emails by group",
    desc: "Launch once to the entire group while every recipient receives an email addressed personally to them and their organization.",
  },
];

const FAQS = [
  {
    q: "How do dynamic templates personalize every email automatically?",
    a: "When contacts are added via CSV import or manual entry, JervixMail captures each contact's name and business name. Every dynamic template binds merge tokens like {{name}} and {{business_name}} so each sent email renders tailored specifically for that recipient.",
  },
  {
    q: "Can we save multiple completely different email templates?",
    a: "Yes. You can create and manage an unlimited library of distinct email templates—such as product announcements, offer passes, event invitations, and partner outreach letters—and pick the right layout for each group send.",
  },
  {
    q: "Can we both upload CSV files and add single contacts manually?",
    a: "Yes. Teams can bulk-import hundreds or thousands of contacts via CSV directly into a group, or manually add individual contacts at any time from the group management screen.",
  },
  {
    q: "How can we use JervixMail for our business?",
    a: "You can deploy JervixMail as a standalone outreach platform for your marketing and sales team, or connect it directly alongside JervixOne and your website lead capture pipelines.",
  },
];

function TemplateWireframeIcon({ id }: { id: TemplateId }) {
  if (id === "launch") {
    return (
      <svg viewBox="0 0 28 24" aria-hidden="true">
        <rect x="2" y="2" width="24" height="7" rx="2" fill="currentColor" opacity="0.9" />
        <rect x="2" y="11" width="11" height="10" rx="2" fill="currentColor" opacity="0.35" />
        <rect x="15" y="11" width="11" height="10" rx="2" fill="currentColor" opacity="0.35" />
      </svg>
    );
  }
  if (id === "offer") {
    return (
      <svg viewBox="0 0 28 24" aria-hidden="true">
        <rect x="4" y="2" width="20" height="5" rx="2" fill="currentColor" opacity="0.5" />
        <rect x="2" y="9" width="24" height="9" rx="2" stroke="currentColor" strokeWidth="1.8" fill="none" />
        <rect x="8" y="20" width="12" height="2.5" rx="1.25" fill="currentColor" opacity="0.85" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 28 24" aria-hidden="true">
      <rect x="2" y="2.5" width="10" height="2.5" rx="1.25" fill="currentColor" opacity="0.9" />
      <rect x="2" y="7" width="24" height="2" rx="1" fill="currentColor" opacity="0.4" />
      <rect x="2" y="11" width="24" height="4" rx="1.5" fill="currentColor" opacity="0.22" />
      <rect x="2" y="16.5" width="24" height="4" rx="1.5" fill="currentColor" opacity="0.22" />
    </svg>
  );
}

export default function JervixMailPage() {
  const [activeGroupId, setActiveGroupId] = useState<GroupId>("enterprise");
  const [activeTemplateId, setActiveTemplateId] = useState<TemplateId>("launch");
  const [receiverName, setReceiverName] = useState<string>(
    SAMPLE_GROUPS[0].defaultReceiver,
  );
  const [businessName, setBusinessName] = useState<string>(
    SAMPLE_GROUPS[0].defaultBusiness,
  );

  const activeGroup =
    SAMPLE_GROUPS.find((group) => group.id === activeGroupId) || SAMPLE_GROUPS[0];
  const activeTemplate =
    DYNAMIC_TEMPLATES.find((tpl) => tpl.id === activeTemplateId) ||
    DYNAMIC_TEMPLATES[0];

  const handleSelectGroup = (group: SampleGroup) => {
    setActiveGroupId(group.id);
    setReceiverName(group.defaultReceiver);
    setBusinessName(group.defaultBusiness);
  };

  const displayReceiver = receiverName.trim() || "Operations Lead";
  const displayBusiness = businessName.trim() || "Your Organization";

  const pageUrl = `${siteUrl}/products/jervixmail`;
  const seoTitle =
    "JervixMail | Dynamic Email Templates, Contact Groups, CSV Import & Personalized Bulk Email";
  const seoDescription =
    "JervixMail lets teams create multiple reusable email templates, organize contact groups, import CSV contacts or add manually, and send bulk group emails dynamically personalized with every receiver's name and business.";
  const pageOgImage = `${siteUrl}/assets/jervixmail-hero.jpg`;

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

      {/* HERO */}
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
              Create reusable dynamic email templates, organize contact groups via instant CSV import or manual entry, and send bulk campaigns by group where every template automatically personalizes each email with receiver name and business.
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
              <a href="#templates-studio" className="jmail-btn jmail-btn--ghost">
                Preview Dynamic Templates
              </a>
            </div>

            <div className="jmail-hero__highlights" aria-label="Core modules">
              <span>Multiple Dynamic Templates</span>
              <span>Contact Groups</span>
              <span>CSV Import &amp; Manual Add</span>
              <span>Auto-Merged Receiver Details</span>
            </div>
          </div>
        </div>
      </section>

      {/* STATS / VALUE STRIP */}
      <section className="jmail-stats-band">
        <div className="jmail-shell">
          <div className="jmail-stats-band__grid">
            {HIGHLIGHTS.map((item) => (
              <div className="jmail-stats-band__item" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.title}</strong>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE DYNAMIC TEMPLATES STUDIO */}
      <section className="jmail-section" id="templates-studio">
        <div className="jmail-shell">
          <div className="jmail-section-head">
            <span className="jmail-eyebrow">Interactive Template Studio</span>
            <h2>
              Multiple dynamic templates tailored per <span>receiver name and business.</span>
            </h2>
            <p>
              Switch between distinct campaign template structures, pick a contact group, or edit the live merge fields to inspect how every dispatched email adapts for each recipient.
            </p>
          </div>

          <div className="jmail-workbench">
            {/* TOP STUDIO TOOLBAR */}
            <div className="jmail-workbench__bar">
              <div className="jmail-workbench__title">
                <span className="jmail-workbench__dot" aria-hidden="true" />
                <strong>JervixMail Template Studio</strong>
                <small>{activeTemplate.layoutBadge}</small>
              </div>
              <div className="jmail-workbench__badges">
                <span>CSV Contact Sync Ready</span>
                <span>Manual Contact Entry</span>
              </div>
            </div>

            <div className="jmail-workbench__body">
              {/* LEFT SIDEBAR: GROUPS, MERGE FIELDS, DYNAMIC TEMPLATES */}
              <aside className="jmail-sidebar">
                <div className="jmail-sidebar__block">
                  <div className="jmail-sidebar__label">
                    <span>Contact Groups</span>
                    <small>{activeGroup.importMix}</small>
                  </div>
                  <div className="jmail-group-list">
                    {SAMPLE_GROUPS.map((group) => (
                      <button
                        type="button"
                        key={group.id}
                        onClick={() => handleSelectGroup(group)}
                        className={`jmail-group-btn ${
                          activeGroupId === group.id ? "is-active" : ""
                        }`}
                      >
                        <strong>{group.label}</strong>
                        <span>{group.countLabel}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="jmail-sidebar__block">
                  <div className="jmail-sidebar__label">
                    <span>Live Personalization Fields</span>
                    <small>Auto-filled per recipient</small>
                  </div>
                  <div className="jmail-merge-inputs">
                    <label>
                      <span>Receiver Name {"{{name}}"}</span>
                      <input
                        type="text"
                        value={receiverName}
                        onChange={(e) => setReceiverName(e.target.value)}
                        placeholder="e.g. Operations Director"
                      />
                    </label>
                    <label>
                      <span>Business Name {"{{business_name}}"}</span>
                      <input
                        type="text"
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="e.g. Northbridge Logistics"
                      />
                    </label>
                  </div>
                </div>

                <div className="jmail-sidebar__block">
                  <div className="jmail-sidebar__label">
                    <span>Dynamic Email Templates</span>
                    <small>Switch layout</small>
                  </div>
                  <div className="jmail-tpl-grid">
                    {DYNAMIC_TEMPLATES.map((tpl) => (
                      <button
                        type="button"
                        key={tpl.id}
                        onClick={() => setActiveTemplateId(tpl.id)}
                        className={`jmail-tpl-card ${
                          activeTemplateId === tpl.id ? "is-active" : ""
                        }`}
                      >
                        <span className="jmail-tpl-card__wireframe">
                          <TemplateWireframeIcon id={tpl.id} />
                        </span>
                        <div>
                          <strong>{tpl.name}</strong>
                          <small>{tpl.subtitle}</small>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </aside>

              {/* RIGHT DYNAMIC TEMPLATE RENDERER */}
              <div className="jmail-canvas" aria-live="polite">
                <div className="jmail-canvas__meta">
                  <div>
                    <span>Target Group:</span>
                    <strong>
                      {activeGroup.label} ({activeGroup.countLabel})
                    </strong>
                  </div>
                  <div>
                    <span>Dynamic Subject:</span>
                    <strong>
                      {activeTemplate.subjectPrefix} {displayBusiness}
                    </strong>
                  </div>
                </div>

                {/* TEMPLATE 1: PRODUCT LAUNCH SHOWCASE */}
                {activeTemplateId === "launch" && (
                  <div className="jmail-tpl-preview jmail-tpl-preview--launch">
                    <div className="jmail-tpl-launch__hero">
                      <span className="jmail-tpl-pill-dark">
                        Release Brief · {displayBusiness}
                      </span>
                      <h4>
                        Upgrade workflows at {displayBusiness} with tailored automation
                      </h4>
                      <p>
                        Custom launch architecture prepared for{" "}
                        <strong>{displayReceiver}</strong>
                      </p>
                    </div>

                    <div className="jmail-tpl-launch__body">
                      <p className="jmail-tpl-greeting">
                        Hello <strong>{displayReceiver}</strong>, we prepared a module rollout guide focused on{" "}
                        {activeGroup.offerContext}
                      </p>

                      <div className="jmail-tpl-launch__cards">
                        <div>
                          <span>Module 01</span>
                          <strong>Dedicated Portal</strong>
                          <small>Live operational dashboard branded for {displayBusiness}.</small>
                        </div>
                        <div>
                          <span>Module 02</span>
                          <strong>Automated Reporting</strong>
                          <small>Weekly executive summaries delivered cleanly to your team.</small>
                        </div>
                      </div>

                      <div className="jmail-tpl-footer-row">
                        <span className="jmail-tpl-merge-note">
                          Merged: <strong>{displayReceiver}</strong> ·{" "}
                          <strong>{displayBusiness}</strong>
                        </span>
                        <a
                          href="#demo"
                          className="jmail-tpl-cta jmail-tpl-cta--navy"
                          data-product-enquiry="true"
                data-product-name="JervixMail"
                        >
                          Review Launch Deck →
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                {/* TEMPLATE 2: PROMOTIONAL OFFER PASS */}
                {activeTemplateId === "offer" && (
                  <div className="jmail-tpl-preview jmail-tpl-preview--offer">
                    <div className="jmail-tpl-offer__top">
                      <span>Priority Business Pass</span>
                      <strong>Reserved for {displayBusiness}</strong>
                    </div>

                    <div className="jmail-tpl-offer__voucher">
                      <div className="jmail-tpl-offer__badge">VIP ACCESS</div>
                      <h4>Complimentary Architecture &amp; Growth Session</h4>
                      <p>
                        Issued specifically for <strong>{displayReceiver}</strong> (
                        {displayBusiness})
                      </p>

                      <div className="jmail-tpl-offer__metrics">
                        <div>
                          <strong>01</strong>
                          <span>Scope Audit</span>
                        </div>
                        <div>
                          <strong>24h</strong>
                          <span>Prototype Plan</span>
                        </div>
                        <div>
                          <strong>100%</strong>
                          <span>Group Ready</span>
                        </div>
                      </div>
                    </div>

                    <div className="jmail-tpl-offer__bottom">
                      <p>
                        Sent cleanly to contacts in{" "}
                        <strong>{activeGroup.label}</strong>—every offer card dynamically populates each receiver&apos;s name and business.
                      </p>
                      <a
                        href="#demo"
                        className="jmail-tpl-cta jmail-tpl-cta--gold"
                        data-product-enquiry="true"
                data-product-name="JervixMail"
                      >
                        Activate Pass for {displayBusiness} →
                      </a>
                    </div>
                  </div>
                )}

                {/* TEMPLATE 3: EXECUTIVE PARTNER BRIEF */}
                {activeTemplateId === "outreach" && (
                  <div className="jmail-tpl-preview jmail-tpl-preview--outreach">
                    <div className="jmail-tpl-outreach__letterhead">
                      <span className="jmail-tpl-monogram">JT</span>
                      <div>
                        <strong>Jervix Technologies · Partner Desk</strong>
                        <small>Prepared for {displayBusiness}</small>
                      </div>
                    </div>

                    <div className="jmail-tpl-outreach__content">
                      <h4>
                        Collaboration Outline for {displayReceiver}
                      </h4>
                      <p>
                        Dear <strong>{displayReceiver}</strong>, following our review of{" "}
                        <strong>{displayBusiness}</strong>, here is a crisp 3-step execution structure tailored for your upcoming delivery goals:
                      </p>

                      <div className="jmail-tpl-outreach__rows">
                        <div>
                          <span>Phase 01</span>
                          <strong>Requirement Discovery</strong>
                          <em>With {displayReceiver}</em>
                        </div>
                        <div>
                          <span>Phase 02</span>
                          <strong>Dedicated Build Sprint</strong>
                          <em>Tailored for {displayBusiness}</em>
                        </div>
                        <div>
                          <span>Phase 03</span>
                          <strong>Production Handover</strong>
                          <em>Full IP &amp; SLA Support</em>
                        </div>
                      </div>

                      <div className="jmail-tpl-footer-row">
                        <span className="jmail-tpl-merge-note">
                          Group: <strong>{activeGroup.label}</strong>
                        </span>
                        <a
                          href="#demo"
                          className="jmail-tpl-cta jmail-tpl-cta--cobalt"
                          data-product-enquiry="true"
                data-product-name="JervixMail"
                        >
                          Confirm Alignment Call →
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES — DARK SECTION */}
      <section className="jmail-section jmail-section--dark">
        <div className="jmail-shell">
          <div className="jmail-section-head jmail-section-head--light">
            <span className="jmail-eyebrow jmail-eyebrow--gold">
              Full Platform Capabilities
            </span>
            <h2>
              Everything required to <span>organize contacts and send with precision.</span>
            </h2>
            <p>
              Built cleanly for growing teams that want total ownership over multiple email templates, audience groups, and personalized group delivery.
            </p>
          </div>

          <div className="jmail-caps-grid">
            {CAPABILITIES.map((feature, i) => (
              <article className="jmail-cap-card" key={feature.title}>
                <div className="jmail-cap-card__top">
                  <span className="jmail-cap-card__icon">
                    <img src={feature.icon} alt="" />
                  </span>
                  <span className="jmail-cap-card__num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WORKFLOW + FAQ SPLIT */}
      <section className="jmail-section jmail-section--cream">
        <div className="jmail-shell">
          <div className="jmail-split-grid">
            <div>
              <div className="jmail-section-head">
                <span className="jmail-eyebrow">4-Step Campaign Flow</span>
                <h2>
                  From contact list to personalized <span>group send in minutes.</span>
                </h2>
              </div>

              <div className="jmail-steps">
                {WORKFLOW_STEPS.map((step) => (
                  <div className="jmail-step" key={step.num}>
                    <span className="jmail-step__num">{step.num}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="jmail-faq-box">
              <span className="jmail-eyebrow">Common Questions</span>
              <h3>JervixMail Answers</h3>
              <div className="jmail-faq-list">
                {FAQS.map((item) => (
                  <div className="jmail-faq-item" key={item.q}>
                    <h4>{item.q}</h4>
                    <p>{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LIGHT BOTTOM CTA */}
      <section className="jmail-cta">
        <div className="jmail-shell">
          <div className="jmail-cta__card">
            <div>
              <span className="jmail-eyebrow">Deploy JervixMail</span>
              <h2>
                Launch dynamic, group-personalized <span>email campaigns today.</span>
              </h2>
              <p>
                Book a walkthrough with Jervix Technologies to see JervixMail live with multiple dynamic templates, contact groups, CSV uploads, and manual entry workflows.
              </p>
            </div>
            <div className="jmail-cta__actions">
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
