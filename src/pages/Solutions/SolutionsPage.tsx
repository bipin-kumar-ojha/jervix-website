import { useState } from "react";
import { Link } from "react-router-dom";
import CardBadgeIcon, { type CardIconName } from "../../components/common/CardBadgeIcon";
import SeoHead from "../../components/SEO/SeoHead";
import { BRAND_NAME, SITE_URL } from "../../data/seoBrand";
import { siteUrl } from "../../data/services";
import "./SolutionsPage.scss";

type TeamUseCaseId =
  | "tech"
  | "agencies"
  | "enterprise"
  | "logistics"
  | "education";

interface TeamUseCase {
  id: TeamUseCaseId;
  icon: CardIconName;
  name: string;
  tagline: string;
  headline: string;
  summary: string;
  activeModules: string[];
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
    icon: "building",
    label: "Organization",
    title: "Departments, Designations & Teams",
    desc: "Structure your company hierarchy cleanly across branches, roles, and reporting lines.",
  },
  {
    icon: "layers",
    label: "Operations",
    title: "Projects, Tasks & Active Timers",
    desc: "Create projects, assign clear task deadlines, and monitor live active execution timers.",
  },
  {
    icon: "users",
    label: "Workforce",
    title: "Attendance, Leave & Employees",
    desc: "Manage daily check-ins, leave approvals, employee records, and internal support tickets.",
  },
  {
    icon: "shield",
    label: "Governance",
    title: "RBAC Roles, Activity & Reports",
    desc: "Control module permissions per user role while reviewing live delivery statistics.",
  },
];

const TEAM_USE_CASES: TeamUseCase[] = [
  {
    id: "tech",
    icon: "cpu",
    name: "Software & SaaS Startups",
    tagline: "Sprint delivery, timers & roles",
    headline: "Keep product squads, engineering leads, and operations synced daily.",
    summary:
      "Fast-moving product startups use JervixOne to organize engineering and QA teams, assign milestone tasks, monitor active timers, and track project delivery progress without juggling five disconnected tools.",
    activeModules: ["Projects", "Task Assignment", "Active Timers", "Activity"],
    benefits: [
      {
        title: "Instant delivery trend clarity",
        detail: "Spot completed, open, scheduled, and overdue tasks live across 7D/14D windows.",
      },
      {
        title: "Clear engineering & intern tracks",
        detail: "Structure teams, designations, and sprint ownership across every active project.",
      },
      {
        title: "Zero permission leaks",
        detail: "Assign exact role-based access across founders, team leads, developers, and HR.",
      },
    ],
    outcomeMetric: "100% Clarity",
    outcomeLabel: "Unified workspace across projects, tasks & employee activity",
  },
  {
    id: "agencies",
    icon: "briefcase",
    name: "Digital & Consulting Agencies",
    tagline: "Client projects, tickets & staff",
    headline: "Deliver client engagements on schedule across departments and specialists.",
    summary:
      "Agencies manage multiple parallel client projects inside JervixOne—tracking team bandwidth, attendance, internal support tickets, and project-wise delivery progress in one command center.",
    activeModules: ["Projects", "Teams", "Support Tickets", "Reports"],
    benefits: [
      {
        title: "Dedicated project breakdown",
        detail: "Inspect completion rates per project and department from one visual overview.",
      },
      {
        title: "Streamlined leave & attendance logs",
        detail: "Plan sprint capacity accurately when staff leave approvals live right next to tasks.",
      },
      {
        title: "Quick manager & user onboarding",
        detail: "Invite new team members and assign designations or project tasks in seconds.",
      },
    ],
    outcomeMetric: "On-Time Delivery",
    outcomeLabel: "Prevent missed client deadlines with live overdue & open task alerts",
  },
  {
    id: "enterprise",
    icon: "building",
    name: "Multi-Department Businesses",
    tagline: "Hierarchy, RBAC & HR operations",
    headline: "Replace scattered spreadsheets with structured company-wide governance.",
    summary:
      "Established SMEs and multi-branch companies map departments, designations, employees, and approval chains inside JervixOne—unifying HR records and daily task execution.",
    activeModules: ["Departments", "Designations", "Roles", "Leave Management"],
    benefits: [
      {
        title: "Structured organizational tree",
        detail: "Keep company profile, departments, designations, and employee profiles always current.",
      },
      {
        title: "Granular RBAC user control",
        detail: "Give department heads operational visibility while protecting sensitive admin controls.",
      },
      {
        title: "Centralized support ticket resolution",
        detail: "Log, route, and resolve internal employee or branch operational tickets quickly.",
      },
    ],
    outcomeMetric: "Single OS",
    outcomeLabel: "Org structure, HR operations & project accountability unified",
  },
  {
    id: "logistics",
    icon: "rocket",
    name: "Operations & Field Service Teams",
    tagline: "Attendance, tasks & activity trails",
    headline: "Coordinate distributed teams with verifiable daily attendance and logs.",
    summary:
      "Service and field-heavy businesses track daily attendance, open task queues, team activity trails, and department completion scores without manual WhatsApp follow-ups.",
    activeModules: ["Attendance", "Activity", "Task Assignment", "Employees"],
    benefits: [
      {
        title: "Real-time workforce attendance",
        detail: "See active team check-ins alongside live open task queues every morning.",
      },
      {
        title: "Time-stamped activity accountability",
        detail: "Review completed work trails and resolution timestamps across field units.",
      },
      {
        title: "Fast ticket escalation",
        detail: "Field staff raise operational blockers cleanly inside Support Tickets for rapid resolution.",
      },
    ],
    outcomeMetric: "24/7 Tracking",
    outcomeLabel: "Continuous operational alignment across office and field teams",
  },
  {
    id: "education",
    icon: "graduation",
    name: "Institutes & Training Organizations",
    tagline: "Faculty, batches & internship ops",
    headline: "Run academic programs, internships, and staff schedules cleanly.",
    summary:
      "Coaching centers, EdTech startups, and training organizations use JervixOne to manage faculty designations, intern cohorts (such as active software internship tracks), attendance, and task reviews.",
    activeModules: ["Teams", "Attendance", "Projects", "Reports"],
    benefits: [
      {
        title: "Dedicated batch & project tracking",
        detail: "Monitor active cohort projects, mentor assignments, and completion percentages.",
      },
      {
        title: "Faculty & staff leave management",
        detail: "Handle leave requests and daily attendance cleanly across academic departments.",
      },
      {
        title: "Transparent progress reporting",
        detail: "Generate clear workspace reports on task completion and team engagement.",
      },
    ],
    outcomeMetric: "Structured",
    outcomeLabel: "Seamless mentor, staff & internship delivery visibility",
  },
];

const OFFER_FEATURES = [
  "Unlimited company structure: Departments, Designations & Teams",
  "Employees directory with Attendance & Leave Management workflows",
  "Projects, Task Assignment & Live Active Timers dashboard",
  "Workspace Delivery Statistics & visual Tasks Breakdown charts",
  "Role-Based Access Control (RBAC), Users & Internal Support Tickets",
  "Priority setup, custom workspace onboarding & GST billing support",
];

const CAPABILITIES = [
  {
    icon: "/assets/jervix-icon/structure-icon.png",
    tone: "blue",
    title: "Departments, Designations & Teams",
    description:
      "Configure your organization profile cleanly—create departments, define designations, group squads into teams, and map clear reporting ownership.",
  },
  {
    icon: "/assets/jervix-icon/task-management-icon.png",
    tone: "teal",
    title: "Projects, Tasks & Live Active Timers",
    description:
      "Launch projects, assign tasks with clear due dates, track overdue vs. scheduled counts, and monitor active execution timers across teams.",
  },
  {
    icon: "/assets/jervix-icon/onboarding-icon.png",
    tone: "gold",
    title: "Attendance & Leave Management",
    description:
      "Streamline employee records, daily attendance logs, and structured leave approval workflows right beside daily operational tasks.",
  },
  {
    icon: "/assets/jervix-icon/incident-tracking-icon.png",
    tone: "navy",
    title: "Internal Support Tickets Desk",
    description:
      "Capture IT, HR, or project blockers cleanly through built-in Support Tickets with clear ownership and fast workspace resolution.",
  },
  {
    icon: "/assets/jervix-icon/reporting-icon.png",
    tone: "blue",
    title: "Delivery Statistics & Executive Reports",
    description:
      "Visualize 7D, 14D, and all-time workspace delivery trends, project progress percentages, and department performance snapshots live.",
  },
  {
    icon: "/assets/jervix-icon/role-management-icon.png",
    tone: "teal",
    title: "Role-Based Access Control (RBAC)",
    description:
      "Manage system users with granular role permissions across Organization, Operations, and Management modules—keeping data secure by design.",
  },
];

const ROLLOUT_STEPS = [
  {
    num: "01",
    title: "Register your workspace",
    desc: "Set up your Organization Profile, logo, and foundational Departments & Designations in minutes.",
  },
  {
    num: "02",
    title: "Add Employees, Teams & Roles",
    desc: "Onboard team members with tailored RBAC Roles and organize squads for clear accountability.",
  },
  {
    num: "03",
    title: "Create Projects & Assign Tasks",
    desc: "Launch active initiatives, allocate task deadlines, enable Attendance & Leave workflows, and start timers.",
  },
  {
    num: "04",
    title: "Monitor live Delivery & Reports",
    desc: "Track task completion rates, activity trails, support tickets, and department progress daily from one view.",
  },
];

const FAQS = [
  {
    q: "What modules are included inside JervixOne?",
    a: "JervixOne includes Organization Management (Dashboard, Profile, Designations, Support Tickets, Teams, Departments, Employees), Operations (Activity, Reports, Leave Management, Attendance, Projects, Task Assignment, Active Timers), and User Management (Roles & Users).",
  },
  {
    q: "How does the ₹1,499/month Year-End Offer work?",
    a: "Organizations that activate JervixOne on or before 31st December lock in full workspace access at ₹1,499/month. Starting after 31st December, the standard organization subscription price is ₹4,999/month.",
  },
  {
    q: "Can we control what different team members can access?",
    a: "Yes. JervixOne features Role-Based Access Control (RBAC) under Management -> Roles & Users so admins can restrict or grant specific permissions per department or designation.",
  },
  {
    q: "Is JervixOne live and accessible online right now?",
    a: "Yes. JervixOne is actively running in production at one.jervix.com—you can request a guided walkthrough or claim the ₹1,499/month Year-End plan directly from this page.",
  },
  {
    q: "Can we use JervixOne alongside JervixMail or custom modules?",
    a: "Yes. Teams can adopt JervixOne as their central Workforce & Operations OS while pairing it cleanly with JervixMail for group outreach or custom workflows engineered by Jervix Technologies.",
  },
];

export function SolutionsPage() {
  const [activeUseCaseId, setActiveUseCaseId] = useState<TeamUseCaseId>("tech");
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  const activeUseCase =
    TEAM_USE_CASES.find((item) => item.id === activeUseCaseId) ||
    TEAM_USE_CASES[0];

  const pageUrl = `${siteUrl}/solutions`;
  const seoTitle =
    "JervixOne | Workforce, HR, Projects, Attendance & Operations OS | Jervix Technologies";
  const seoDescription =
    "JervixOne unifies departments, designations, teams, employees, attendance, leave management, projects, task assignment, RBAC roles, and delivery analytics in one OS. Year-End Offer: ₹1,499/month till 31st December.";
  const pageOgImage = `${siteUrl}/assets/jervixOne_dashboard.png`;
  const offerWhatsAppUrl =
    "https://wa.me/919507693321?text=" +
    encodeURIComponent(
      "Hi Jervix Technologies, I would like to claim the JervixOne Year-End Offer (₹1,499/month till 31st December).",
    );

  return (
    <main className="jone">
      <SeoHead
        title={seoTitle}
        description={seoDescription}
        canonicalUrl={pageUrl}
        ogImage={pageOgImage}
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "JervixOne",
            url: pageUrl,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            description: seoDescription,
            offers: {
              "@type": "Offer",
              price: "1499",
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
      <section className="jone-hero">
        <div className="jone-hero__backdrop" aria-hidden="true">
          <img
            src="/assets/jervix-solutions-hero.jpg"
            alt=""
            width={1344}
            height={756}
            loading="eager"
            decoding="async"
          />
          <span className="jone-hero__scrim" />
        </div>

        <div className="jone-shell">
          <div className="jone-hero__content">
            <span className="jone-pill">
              <span className="jone-pill__dot" aria-hidden="true" />
              Flagship Product · JervixOne OS
            </span>
            <h1>
              JervixOne: <span>Workforce &amp; Operations OS</span>
            </h1>
            <p>
              Unify departments, designations, teams, employees, attendance, leave management, projects, task assignment, active timers, and role-based governance—engineered in one live executive workspace.
            </p>

            <div className="jone-hero__actions">
              <a
                href="#demo"
                className="jone-btn jone-btn--primary"
                data-product-enquiry="true"
                data-product-name="JervixOne"
              >
                Request JervixOne Demo
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" />
                </svg>
              </a>
              <a href="#jervixone-offer" className="jone-btn jone-btn--ghost">
                Claim ₹1,499/mo Year-End Offer
              </a>
            </div>

            <div className="jone-hero__highlights" aria-label="Core modules">
              <span>Departments &amp; Teams</span>
              <span>Projects &amp; Tasks</span>
              <span>Attendance &amp; Leave</span>
              <span>RBAC &amp; Live Reports</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SEAMLESS ARCHITECTURAL PILLAR STRIP */}
      <section className="jone-pillars-band">
        <div className="jone-shell">
          <div className="jone-pillars-strip">
            {HIGHLIGHTS.map((item) => (
              <div className="jone-pillar-col" key={item.label}>
                <div className="jone-pillar-col__top">
                  <span className="jone-pillar-col__icon">
                    <CardBadgeIcon name={item.icon} size={16} />
                  </span>
                  <span className="jone-pillar-col__tag">{item.label}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. REAL JERVIXONE DASHBOARD SHOWCASE */}
      <section className="jone-section jone-section--white">
        <div className="jone-shell">
          <div className="jone-section-head">
            <span className="jone-eyebrow">Live Workspace Overview</span>
            <h2>
              Inside the <span>JervixOne Dashboard</span>
            </h2>
            <p>
              Monitor active employees, open projects, task completion health, active timers, attendance, leave requests, and real-time workspace delivery trends from a single command console.
            </p>
          </div>

          <div className="jone-dashboard-showcase">
            <div className="jone-dashboard-showcase__chrome">
              <div className="jone-dashboard-showcase__dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="jone-dashboard-showcase__url">
                one.jervix.com · Organization, Operations &amp; Management Console
              </span>
              <span className="jone-dashboard-showcase__pill">Live Workspace</span>
            </div>
            <div className="jone-dashboard-showcase__frame">
              <img
                src="/assets/jervixOne_dashboard.png"
                alt="JervixOne Dashboard displaying Organization modules, Active Projects, Task Completion, Workspace delivery statistics, Tasks breakdown, Attendance, Leave Management, and Roles"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div className="jone-console-highlights">
            <div className="jone-console-highlight">
              <span className="jone-console-highlight__dot jone-console-highlight__dot--blue" />
              <div>
                <strong>Organization Architecture</strong>
                <span>Dashboard, Profile, Designations, Departments, Teams &amp; Support Tickets</span>
              </div>
            </div>
            <div className="jone-console-highlight">
              <span className="jone-console-highlight__dot jone-console-highlight__dot--gold" />
              <div>
                <strong>Daily Operations &amp; HR</strong>
                <span>Projects, Task Assignment, Active Timers, Attendance &amp; Leave Management</span>
              </div>
            </div>
            <div className="jone-console-highlight">
              <span className="jone-console-highlight__dot jone-console-highlight__dot--teal" />
              <div>
                <strong>Analytics &amp; Governance</strong>
                <span>Delivery Statistics, Tasks Breakdown, Activity Logs, Reports &amp; RBAC Roles</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHO CAN USE JERVIXONE & BENEFITS (INTERACTIVE VERTICALS) */}
      <section className="jone-section jone-section--cream" id="jervixone-use-cases">
        <div className="jone-shell">
          <div className="jone-section-head">
            <span className="jone-eyebrow">Built for Scaling Organizations</span>
            <h2>
              Who uses JervixOne and the{" "}
              <span>benefits they unlock daily.</span>
            </h2>
            <p>
              Select an organization type to see which JervixOne modules power their daily operations and how leadership gains instant clarity.
            </p>
          </div>

          <div className="jone-verticals-stage">
            <div
              className="jone-verticals-nav"
              role="tablist"
              aria-label="Organization categories"
            >
              {TEAM_USE_CASES.map((vertical) => {
                const isActive = vertical.id === activeUseCase.id;
                return (
                  <button
                    key={vertical.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`jone-vertical-tab${isActive ? " is-active" : ""}`}
                    onClick={() => setActiveUseCaseId(vertical.id)}
                  >
                    <span className="jone-vertical-tab__icon">
                      <CardBadgeIcon name={vertical.icon} size={17} />
                    </span>
                    <span className="jone-vertical-tab__text">
                      <strong>{vertical.name}</strong>
                      <small>{vertical.tagline}</small>
                    </span>
                    <span className="jone-vertical-tab__arrow" aria-hidden="true">
                      →
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="jone-vertical-spotlight" aria-live="polite">
              <div className="jone-vertical-spotlight__top">
                <div>
                  <span className="jone-vertical-spotlight__kicker">
                    {activeUseCase.name}
                  </span>
                  <h3>{activeUseCase.headline}</h3>
                </div>
                <div className="jone-vertical-outcome">
                  <strong>{activeUseCase.outcomeMetric}</strong>
                  <span>{activeUseCase.outcomeLabel}</span>
                </div>
              </div>

              <p className="jone-vertical-spotlight__summary">
                {activeUseCase.summary}
              </p>

              <div className="jone-vertical-groups">
                <span>Key Modules Activated:</span>
                <div className="jone-vertical-groups__chips">
                  {activeUseCase.activeModules.map((mod) => (
                    <span key={mod}>{mod}</span>
                  ))}
                </div>
              </div>

              <div className="jone-vertical-benefits">
                {activeUseCase.benefits.map((benefit) => (
                  <div className="jone-vertical-benefit" key={benefit.title}>
                    <span className="jone-vertical-benefit__idx">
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

      {/* 5. YEAR-END OFFER SECTION (₹1,499/mo till 31st Dec -> ₹4,999/mo after) */}
      <section className="jone-section jone-section--tinted" id="jervixone-offer">
        <div className="jone-shell">
          <div className="jone-offer-shell">
            {/* LEFT OFFER NARRATIVE */}
            <div className="jone-offer-copy">
              <span className="jone-offer-badge">
                <span className="jone-offer-badge__dot" aria-hidden="true" />
                Year-End Offer · Valid Till 31st December
              </span>

              <h2>
                Launch JervixOne for your team at{" "}
                <span>₹1,499/month till 31st December.</span>
              </h2>

              <p>
                Lock in complete organization access—covering HR, departments, attendance, projects, task timers, support tickets, and RBAC—at{" "}
                <strong>₹1,499/month</strong> before 31st December. Standard pricing after 31st December is{" "}
                <strong>₹4,999/month</strong>, saving your business{" "}
                <strong>₹3,500 every month</strong>.
              </p>

              <div className="jone-offer-timeline" aria-label="Pricing window">
                <div className="jone-offer-window jone-offer-window--active">
                  <span className="jone-offer-window__tag">Till 31st Dec</span>
                  <strong>₹1,499 / month</strong>
                  <small>Year-End Early Organization Rate</small>
                </div>
                <div className="jone-offer-window">
                  <span className="jone-offer-window__tag">After 31st Dec</span>
                  <strong>₹4,999 / month</strong>
                  <small>Standard Organization Plan</small>
                </div>
              </div>

              <ul className="jone-offer-checklist">
                {OFFER_FEATURES.map((item) => (
                  <li key={item}>
                    <span className="jone-offer-check" aria-hidden="true">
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
            <div className="jone-offer-card">
              <div className="jone-offer-card__ribbon">
                <span>Save ₹3,500 / mo</span>
                <small>Ends 31st Dec</small>
              </div>

              <div className="jone-offer-card__body">
                <span className="jone-offer-card__plan">
                  JervixOne · Complete Organization OS
                </span>

                <div className="jone-offer-price">
                  <span className="jone-offer-price__was">₹4,999</span>
                  <div className="jone-offer-price__now">
                    <strong>₹1,499</strong>
                    <span>/ month</span>
                  </div>
                </div>

                <p className="jone-offer-price-note">
                  Available till <strong>31st December</strong> · Standard rate becomes{" "}
                  <strong>₹4,999/month</strong> after 31st Dec.
                </p>

                <div className="jone-offer-highlights">
                  <div>
                    <strong>Org + HR</strong>
                    <span>Attendance &amp; Leave</span>
                  </div>
                  <div>
                    <strong>Projects</strong>
                    <span>Tasks &amp; Timers</span>
                  </div>
                  <div>
                    <strong>Security</strong>
                    <span>RBAC + Logs</span>
                  </div>
                </div>

                <div className="jone-offer-card__actions">
                  <a
                    href="#demo"
                    className="jone-btn jone-btn--primary jone-offer-card__cta"
                    data-product-enquiry="true"
                    data-product-name="JervixOne"
                  >
                    Claim ₹1,499/mo Offer Now
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" />
                    </svg>
                  </a>
                  <a
                    href={offerWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="jone-btn jone-btn--ghost jone-offer-card__cta"
                  >
                    Book on WhatsApp
                  </a>
                </div>

                <span className="jone-offer-card__foot">
                  Live at one.jervix.com · GST invoice provided · Dedicated onboarding
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BORDERLESS CAPABILITIES SHOWCASE */}
      <section className="jone-section jone-section--white">
        <div className="jone-shell">
          <div className="jone-section-head">
            <span className="jone-eyebrow">Full Platform Capabilities</span>
            <h2>
              Everything growing teams need in{" "}
              <span>one connected workspace.</span>
            </h2>
            <p>
              Built to bring organizational hierarchy, daily HR workflows, project task delivery, and permission governance together seamlessly.
            </p>
          </div>

          <div className="jone-caps-grid">
            {CAPABILITIES.map((feature) => (
              <article
                className={`jone-cap-tile jone-cap-tile--${feature.tone}`}
                key={feature.title}
              >
                <div className="jone-cap-tile__top">
                  <span className="jone-cap-tile__icon">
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

      {/* 7. CONNECTED ROLLOUT TIMELINE + EXPANDABLE FAQ ACCORDION */}
      <section className="jone-section jone-section--cream">
        <div className="jone-shell">
          <div className="jone-split-grid">
            <div>
              <div className="jone-section-head">
                <span className="jone-eyebrow">Fast Team Rollout</span>
                <h2>
                  Take your entire organization{" "}
                  <span>live in four clean steps.</span>
                </h2>
              </div>

              <div className="jone-timeline">
                {ROLLOUT_STEPS.map((step) => (
                  <div className="jone-timeline__item" key={step.num}>
                    <span className="jone-timeline__marker">{step.num}</span>
                    <div className="jone-timeline__content">
                      <h3>{step.title}</h3>
                      <p>{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="jone-faq-panel">
              <span className="jone-eyebrow">Common Questions</span>
              <h3>JervixOne Answers</h3>
              <div className="jone-faq-accordion">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      className={`jone-faq-entry${isOpen ? " is-open" : ""}`}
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
      <section className="jone-cta">
        <div className="jone-shell">
          <div className="jone-cta__banner">
            <div>
              <span className="jone-eyebrow">Year-End Access · ₹1,499/mo</span>
              <h2>
                Run every department, project &amp; team inside{" "}
                <span>JervixOne today.</span>
              </h2>
              <p>
                Lock in ₹1,499/month JervixOne workspace access before 31st December (₹4,999/month after 31st Dec)—or pair it with JervixMail for complete company growth.
              </p>
            </div>
            <div className="jone-cta__actions">
              <a
                href="#demo"
                className="jone-btn jone-btn--primary"
                data-product-enquiry="true"
                data-product-name="JervixOne"
              >
                Claim ₹1,499/mo Access
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5" />
                </svg>
              </a>
              <a
                href="https://one.jervix.com"
                target="_blank"
                rel="noopener noreferrer"
                className="jone-btn jone-btn--ghost"
              >
                Open JervixOne
              </a>
              <Link to="/products/jervixmail" className="jone-btn jone-btn--ghost">
                Explore JervixMail
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default SolutionsPage;
