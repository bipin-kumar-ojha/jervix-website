import { useEffect, useMemo, useState } from "react";
import type {
  OrganizationPlan,
  OrganizationRecord,
  PlatformStatus,
  SubscriptionStatus,
} from "../../services/organizationsApi";

interface OrganizationsSectionProps {
  organizations: OrganizationRecord[];
  loading: boolean;
  error: string | null;
  endpointUsed: string | null;
  isSingleScopeFallback: boolean;
  onRetry: () => void;
}

const PLATFORM_STATUS_OPTIONS: Array<{ value: PlatformStatus | ""; label: string }> = [
  { value: "", label: "All statuses" },
  { value: "active", label: "Active" },
  { value: "trial", label: "Trial" },
  { value: "pending", label: "Pending" },
  { value: "past_due", label: "Past Due" },
  { value: "expired", label: "Expired" },
  { value: "suspended", label: "Suspended" },
  { value: "cancelled", label: "Cancelled" },
];

const PLATFORM_LABELS: Record<PlatformStatus, string> = {
  pending: "Pending",
  trial: "Trial",
  active: "Active",
  past_due: "Past Due",
  expired: "Expired",
  suspended: "Suspended",
  cancelled: "Cancelled",
};

const SUBSCRIPTION_LABELS: Record<SubscriptionStatus, string> = {
  active: "Active",
  inactive: "Inactive",
  expired: "Expired",
};

const PLAN_LABELS: Record<OrganizationPlan, string> = {
  free: "Free",
  pro: "Pro",
  enterprise: "Enterprise",
};

function formatDate(iso?: string | null): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatDateTime(iso?: string | null): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getInitials(name?: string): string {
  if (!name) return "OR";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ""}${parts[1][0] || ""}`.toUpperCase();
}

function formatRefValue(
  ref?: string | { _id: string; name?: string; email?: string; city?: string } | null
): string {
  if (!ref) return "—";
  if (typeof ref === "string") return ref;
  if (ref.name && ref.email) return `${ref.name} (${ref.email})`;
  if (ref.name && ref.city) return `${ref.name} · ${ref.city}`;
  return ref.name || ref.email || ref.city || ref._id || "—";
}

function getOrgContactEmail(org: OrganizationRecord): string | null {
  if (org.businessEmail && org.businessEmail.trim()) return org.businessEmail.trim();
  if (org.ownerId && typeof org.ownerId === "object" && org.ownerId.email) {
    return org.ownerId.email;
  }
  return null;
}

function normalizeUrl(url?: string): string | null {
  if (!url || !url.trim()) return null;
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export default function OrganizationsSection({
  organizations,
  loading,
  error,
  endpointUsed,
  isSingleScopeFallback,
  onRetry,
}: OrganizationsSectionProps) {
  const [statusFilter, setStatusFilter] = useState<PlatformStatus | "">("");
  const [planFilter, setPlanFilter] = useState<OrganizationPlan | "">("");
  const [subFilter, setSubFilter] = useState<SubscriptionStatus | "">("");
  const [searchInput, setSearchInput] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(15);
  const [selectedOrg, setSelectedOrg] = useState<OrganizationRecord | null>(null);

  useEffect(() => {
    if (!selectedOrg) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedOrg(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selectedOrg]);

  const kpis = useMemo(() => {
    let active = 0;
    let trialOrPending = 0;
    let verified = 0;
    let paid = 0;

    organizations.forEach((org) => {
      if (org.platformStatus === "active") active += 1;
      if (org.platformStatus === "trial" || org.platformStatus === "pending") {
        trialOrPending += 1;
      }
      if (org.isVerified) verified += 1;
      if (org.plan === "pro" || org.plan === "enterprise") paid += 1;
    });

    return {
      total: organizations.length,
      active,
      trialOrPending,
      verified,
      paid,
    };
  }, [organizations]);

  const filteredOrgs = useMemo(() => {
    const q = searchInput.trim().toLowerCase();
    return organizations.filter((org) => {
      if (statusFilter && org.platformStatus !== statusFilter) return false;
      if (planFilter && org.plan !== planFilter) return false;
      if (subFilter && org.subscriptionStatus !== subFilter) return false;
      if (!q) return true;

      const ownerName =
        org.ownerId && typeof org.ownerId === "object" ? org.ownerId.name : "";
      const ownerEmail =
        org.ownerId && typeof org.ownerId === "object" ? org.ownerId.email : "";

      const haystack = [
        org.name,
        org.displayName,
        org.legalName,
        org.orgCode,
        org.industry,
        org.businessEmail,
        ownerName,
        ownerEmail,
        org.phone,
        org.gstNumber,
        org.panNumber,
        org.subscriptionKey,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [organizations, planFilter, searchInput, statusFilter, subFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredOrgs.length / Math.max(1, limit)));
  const currentPage = Math.min(page, totalPages);
  const paginatedOrgs = useMemo(() => {
    const start = (currentPage - 1) * limit;
    return filteredOrgs.slice(start, start + limit);
  }, [currentPage, filteredOrgs, limit]);

  return (
    <>
      <section className="leads-dash__kpis" aria-label="Organizations overview">
        <article className="leads-kpi">
          <div className="leads-kpi__head">
            <span>Total Organizations</span>
            <span className="leads-kpi__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="16" rx="3" />
                <path d="M8 9h3m-3 4h3m5-4h.01M16 13h.01M9 20v-3h6v3" />
              </svg>
            </span>
          </div>
          <strong>{kpis.total}</strong>
          <small>{endpointUsed ? `Synced · ${endpointUsed}` : "Registered workspaces"}</small>
        </article>
        <article className="leads-kpi leads-kpi--blue">
          <div className="leads-kpi__head">
            <span>Active Platform</span>
            <span className="leads-kpi__icon leads-kpi__icon--blue" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
            </span>
          </div>
          <strong>{kpis.active}</strong>
          <small>Live active tenants</small>
        </article>
        <article className="leads-kpi leads-kpi--amber">
          <div className="leads-kpi__head">
            <span>Trial &amp; Pending</span>
            <span className="leads-kpi__icon leads-kpi__icon--amber" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
            </span>
          </div>
          <strong>{kpis.trialOrPending}</strong>
          <small>Onboarding or trial</small>
        </article>
        <article className="leads-kpi leads-kpi--green">
          <div className="leads-kpi__head">
            <span>Verified &amp; Paid</span>
            <span className="leads-kpi__icon leads-kpi__icon--green" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 2 4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
          </div>
          <strong>{kpis.verified}</strong>
          <small>{kpis.paid} Pro / Enterprise plan</small>
        </article>
      </section>

      <section className="leads-panel" aria-label="Organizations list">
        <div className="leads-toolbar leads-toolbar--stacked">
          <div className="leads-toolbar__tabs-row">
            <div className="leads-tabs" role="tablist" aria-label="Filter by platform status">
              {PLATFORM_STATUS_OPTIONS.map((opt) => {
                const isActive = statusFilter === opt.value;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`leads-tab${isActive ? " is-active" : ""}`}
                    onClick={() => {
                      setStatusFilter(opt.value);
                      setPage(1);
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="leads-toolbar__controls leads-toolbar__controls--orgs">
            <div className="leads-search">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                type="search"
                placeholder="Search org name, code, owner email, GST..."
                value={searchInput}
                onChange={(event) => {
                  setSearchInput(event.target.value);
                  setPage(1);
                }}
                aria-label="Search organizations"
              />
            </div>

            <div className="leads-toolbar__selects">
              <select
                aria-label="Filter by plan"
                value={planFilter}
                onChange={(event) => {
                  setPlanFilter(event.target.value as OrganizationPlan | "");
                  setPage(1);
                }}
              >
                <option value="">All plans</option>
                <option value="free">Free</option>
                <option value="pro">Pro</option>
                <option value="enterprise">Enterprise</option>
              </select>

              <select
                aria-label="Filter by subscription status"
                value={subFilter}
                onChange={(event) => {
                  setSubFilter(event.target.value as SubscriptionStatus | "");
                  setPage(1);
                }}
              >
                <option value="">All subscriptions</option>
                <option value="active">Sub: Active</option>
                <option value="inactive">Sub: Inactive</option>
                <option value="expired">Sub: Expired</option>
              </select>

              <select
                aria-label="Organizations per page"
                value={limit}
                onChange={(event) => {
                  setLimit(Number(event.target.value));
                  setPage(1);
                }}
              >
                <option value={10}>10 / page</option>
                <option value={15}>15 / page</option>
                <option value={30}>30 / page</option>
                <option value={50}>50 / page</option>
              </select>
            </div>
          </div>
        </div>

        {isSingleScopeFallback && !error && (
          <div className="leads-notice leads-notice--info" role="status">
            Showing the authenticated organization returned by <code>{endpointUsed}</code>. Expose an
            admin list endpoint (e.g. <code>GET /api/organizations</code> or{" "}
            <code>GET /api/v1/organizations</code>) on the API to list all tenant organizations.
          </div>
        )}

        {error && (
          <div className="leads-notice leads-notice--error" role="alert">
            <span>{error}</span>
            <button type="button" onClick={onRetry}>
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <div className="leads-empty">
            <div className="leads-spinner" aria-hidden="true" />
            <p>Loading organizations...</p>
          </div>
        ) : paginatedOrgs.length === 0 ? (
          <div className="leads-empty">
            <h3>No organizations found</h3>
            <p>
              {statusFilter || planFilter || subFilter || searchInput.trim()
                ? "Try clearing your search or status/plan filters."
                : "Registered organizations will appear here once available from the API."}
            </p>
          </div>
        ) : (
          <>
            <div className="leads-table-wrap">
              <table className="leads-table">
                <thead>
                  <tr>
                    <th>Organization</th>
                    <th>Industry &amp; Size</th>
                    <th>Contact</th>
                    <th>Plan &amp; Subscription</th>
                    <th>Platform Status</th>
                    <th>Created</th>
                    <th className="is-right">Details</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedOrgs.map((org) => {
                    const pStatus = org.platformStatus || "pending";
                    const sStatus = org.subscriptionStatus || "inactive";
                    const plan = org.plan || "free";
                    const brandBg = org.darkColor || "#14213D";
                    const brandAccent = org.primaryColor || "#2457F5";

                    return (
                      <tr key={org._id}>
                        <td>
                          <div className="org-identity">
                            {org.logoUrl ? (
                              <img
                                src={org.logoUrl}
                                alt={org.name}
                                className="org-avatar org-avatar--img"
                              />
                            ) : (
                              <span
                                className="org-avatar"
                                style={{
                                  background: `linear-gradient(135deg, ${brandBg}, ${brandAccent})`,
                                }}
                                aria-hidden="true"
                              >
                                {getInitials(org.displayName || org.name)}
                              </span>
                            )}
                            <div className="org-identity__text">
                              <button
                                type="button"
                                className="leads-name-btn"
                                onClick={() => setSelectedOrg(org)}
                              >
                                <strong>
                                  {org.name}
                                  {org.isVerified && (
                                    <span
                                      className="org-verified-badge"
                                      title="Verified organization"
                                      aria-label="Verified"
                                    >
                                      ✓
                                    </span>
                                  )}
                                </strong>
                                <span>
                                  {org.orgCode ? `${org.orgCode}` : org.legalName || "—"}
                                  {org.displayName && org.displayName !== org.name
                                    ? ` · ${org.displayName}`
                                    : ""}
                                </span>
                              </button>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="leads-interest-cell">
                            <strong>{org.industry || "Not specified"}</strong>
                            <span className="org-subtext">
                              {org.companySize ? `${org.companySize} employees` : "Size —"}
                              {org.foundedYear ? ` · Est. ${org.foundedYear}` : ""}
                            </span>
                          </div>
                        </td>
                        <td>
                          <div className="leads-contact-cell">
                            {getOrgContactEmail(org) ? (
                              <a href={`mailto:${getOrgContactEmail(org)}`}>{getOrgContactEmail(org)}</a>
                            ) : (
                              <span className="org-subtext">No email</span>
                            )}
                            {org.phone ? (
                              <a href={`tel:${org.phone}`}>{org.phone}</a>
                            ) : (
                              <span className="org-subtext">No phone</span>
                            )}
                          </div>
                        </td>
                        <td>
                          <div className="org-plan-cell">
                            <div className="org-plan-row">
                              <span className={`org-plan-badge is-${plan}`}>
                                {PLAN_LABELS[plan] || plan}
                              </span>
                              <span className={`org-sub-badge is-sub-${sStatus}`}>
                                {SUBSCRIPTION_LABELS[sStatus] || sStatus}
                              </span>
                            </div>
                            <span className="org-subtext">
                              {org.subscriptionKey || "Free Trial"}
                            </span>
                          </div>
                        </td>
                        <td>
                          <span className={`org-platform-pill is-plat-${pStatus}`}>
                            {PLATFORM_LABELS[pStatus] || pStatus}
                          </span>
                        </td>
                        <td className="leads-date-cell">{formatDate(org.createdAt)}</td>
                        <td className="leads-actions-cell">
                          <button
                            type="button"
                            className="leads-mini-btn leads-mini-btn--view"
                            onClick={() => setSelectedOrg(org)}
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="leads-mobile-cards">
              {paginatedOrgs.map((org) => {
                const pStatus = org.platformStatus || "pending";
                const sStatus = org.subscriptionStatus || "inactive";
                const plan = org.plan || "free";
                const brandBg = org.darkColor || "#14213D";
                const brandAccent = org.primaryColor || "#2457F5";

                return (
                  <article className="leads-mcard org-mcard" key={org._id}>
                    <div className="leads-mcard__top">
                      <div className="org-identity">
                        {org.logoUrl ? (
                          <img
                            src={org.logoUrl}
                            alt={org.name}
                            className="org-avatar org-avatar--img"
                          />
                        ) : (
                          <span
                            className="org-avatar"
                            style={{
                              background: `linear-gradient(135deg, ${brandBg}, ${brandAccent})`,
                            }}
                            aria-hidden="true"
                          >
                            {getInitials(org.displayName || org.name)}
                          </span>
                        )}
                        <div className="org-identity__text">
                          <h3>
                            {org.name}
                            {org.isVerified && (
                              <span
                                className="org-verified-badge"
                                title="Verified organization"
                                aria-label="Verified"
                              >
                                ✓
                              </span>
                            )}
                          </h3>
                          <p>{org.orgCode || org.legalName || "Organization"}</p>
                        </div>
                      </div>
                      <span className={`org-platform-pill is-plat-${pStatus}`}>
                        {PLATFORM_LABELS[pStatus] || pStatus}
                      </span>
                    </div>

                    <div className="leads-mcard__specs">
                      <div>
                        <span>Industry</span>
                        <strong>{org.industry || "General"}</strong>
                      </div>
                      <div>
                        <span>Plan &amp; Sub</span>
                        <strong>
                          {PLAN_LABELS[plan] || plan} · {SUBSCRIPTION_LABELS[sStatus] || sStatus}
                        </strong>
                      </div>
                    </div>

                    {(getOrgContactEmail(org) || org.phone) && (
                      <div className="leads-mcard__links">
                        {getOrgContactEmail(org) && (
                          <a href={`mailto:${getOrgContactEmail(org)}`}>{getOrgContactEmail(org)}</a>
                        )}
                        {org.phone && <a href={`tel:${org.phone}`}>{org.phone}</a>}
                      </div>
                    )}

                    <div className="org-mcard__foot">
                      <span className="org-subtext">Created {formatDate(org.createdAt)}</span>
                      <button
                        type="button"
                        className="leads-mini-btn leads-mini-btn--view"
                        onClick={() => setSelectedOrg(org)}
                      >
                        View Details
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            <footer className="leads-pagination">
              <span>
                Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong> ·{" "}
                <strong>{filteredOrgs.length}</strong> organizations
              </span>
              <div className="leads-pagination__btns">
                <button
                  type="button"
                  disabled={currentPage <= 1 || loading}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={currentPage >= totalPages || loading}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  Next
                </button>
              </div>
            </footer>
          </>
        )}
      </section>

      {selectedOrg && (
        <div
          className="leads-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-org-title"
          onClick={() => setSelectedOrg(null)}
        >
          <aside className="leads-drawer org-drawer" onClick={(event) => event.stopPropagation()}>
            <div
              className="org-drawer__cover"
              style={
                selectedOrg.coverImageUrl
                  ? {
                      backgroundImage: `linear-gradient(180deg, rgba(7,27,48,0.28), rgba(7,27,48,0.78)), url(${selectedOrg.coverImageUrl})`,
                    }
                  : {
                      background: `linear-gradient(135deg, ${selectedOrg.darkColor || "#14213D"} 0%, ${selectedOrg.primaryColor || "#2457F5"} 100%)`,
                    }
              }
            >
              <button
                type="button"
                className="org-drawer__close"
                aria-label="Close organization details"
                onClick={() => setSelectedOrg(null)}
              >
                ×
              </button>

              <div className="org-drawer__hero">
                {selectedOrg.logoUrl ? (
                  <img
                    src={selectedOrg.logoUrl}
                    alt={selectedOrg.name}
                    className="org-drawer__logo"
                  />
                ) : (
                  <div className="org-drawer__logo org-drawer__logo--fallback">
                    {getInitials(selectedOrg.displayName || selectedOrg.name)}
                  </div>
                )}
                <div className="org-drawer__title-block">
                  <div className="org-drawer__badges">
                    {selectedOrg.orgCode && <span className="org-code-chip">{selectedOrg.orgCode}</span>}
                    {selectedOrg.isVerified && <span className="org-code-chip">Verified ✓</span>}
                  </div>
                  <h2 id="drawer-org-title">{selectedOrg.name}</h2>
                  {(selectedOrg.legalName || selectedOrg.displayName) && (
                    <p>{selectedOrg.legalName || selectedOrg.displayName}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="leads-drawer__body">
              {(selectedOrg.businessEmail ||
                selectedOrg.phone ||
                selectedOrg.website ||
                selectedOrg.linkedIn) && (
                <div className="org-drawer__quick">
                  {selectedOrg.businessEmail && (
                    <a href={`mailto:${selectedOrg.businessEmail}`}>Email</a>
                  )}
                  {selectedOrg.phone && <a href={`tel:${selectedOrg.phone}`}>Call</a>}
                  {normalizeUrl(selectedOrg.website) && (
                    <a
                      href={normalizeUrl(selectedOrg.website) || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Website ↗
                    </a>
                  )}
                  {normalizeUrl(selectedOrg.linkedIn) && (
                    <a
                      href={normalizeUrl(selectedOrg.linkedIn) || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn ↗
                    </a>
                  )}
                </div>
              )}

              {(selectedOrg.platformStatus === "suspended" || selectedOrg.suspensionReason) && (
                <div className="org-suspension-alert" role="alert">
                  <strong>
                    Suspended{selectedOrg.suspendedAt ? ` on ${formatDate(selectedOrg.suspendedAt)}` : ""}
                  </strong>
                  <p>{selectedOrg.suspensionReason || "No suspension reason recorded."}</p>
                </div>
              )}

              <div className="org-detail-group">
                <h3>Subscription &amp; Platform</h3>
                <dl className="leads-drawer__dl org-dl-grid">
                  <div>
                    <dt>Platform Status</dt>
                    <dd>
                      <span
                        className={`org-platform-pill is-plat-${selectedOrg.platformStatus || "pending"}`}
                      >
                        {PLATFORM_LABELS[selectedOrg.platformStatus || "pending"] ||
                          selectedOrg.platformStatus}
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt>Subscription Status</dt>
                    <dd>
                      <span
                        className={`org-sub-badge is-sub-${selectedOrg.subscriptionStatus || "inactive"}`}
                      >
                        {SUBSCRIPTION_LABELS[selectedOrg.subscriptionStatus || "inactive"] ||
                          selectedOrg.subscriptionStatus}
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt>Plan</dt>
                    <dd>{PLAN_LABELS[selectedOrg.plan || "free"] || selectedOrg.plan || "Free"}</dd>
                  </div>
                  <div>
                    <dt>Subscription Key</dt>
                    <dd>{selectedOrg.subscriptionKey || "Free Trial"}</dd>
                  </div>
                  <div>
                    <dt>Activation Code</dt>
                    <dd>
                      {selectedOrg.activationCode || "—"}{" "}
                      {selectedOrg.activationCode
                        ? selectedOrg.activationCodeUsed
                          ? "(Used)"
                          : "(Unused)"
                        : ""}
                    </dd>
                  </div>
                  <div>
                    <dt>Activated At</dt>
                    <dd>{formatDateTime(selectedOrg.activatedAt)}</dd>
                  </div>
                  <div>
                    <dt>Subscription Expires</dt>
                    <dd>{formatDate(selectedOrg.subscriptionExpiresAt)}</dd>
                  </div>
                  <div>
                    <dt>Trial / Code Expires</dt>
                    <dd>{formatDate(selectedOrg.expiresAt)}</dd>
                  </div>
                </dl>
              </div>

              <div className="org-detail-group">
                <h3>Business Profile</h3>
                <dl className="leads-drawer__dl org-dl-grid">
                  <div>
                    <dt>Display Name</dt>
                    <dd>{selectedOrg.displayName || "—"}</dd>
                  </div>
                  <div>
                    <dt>Industry</dt>
                    <dd>{selectedOrg.industry || "—"}</dd>
                  </div>
                  <div>
                    <dt>Company Size</dt>
                    <dd>{selectedOrg.companySize || "—"}</dd>
                  </div>
                  <div>
                    <dt>Founded Year</dt>
                    <dd>{selectedOrg.foundedYear ?? "—"}</dd>
                  </div>
                  <div>
                    <dt>Business Email</dt>
                    <dd>{selectedOrg.businessEmail || "—"}</dd>
                  </div>
                  <div>
                    <dt>Phone</dt>
                    <dd>{selectedOrg.phone || "—"}</dd>
                  </div>
                  {selectedOrg.description && (
                    <div className="org-dl-span2">
                      <dt>Description</dt>
                      <dd>{selectedOrg.description}</dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="org-detail-group">
                <h3>Legal &amp; Compliance</h3>
                <dl className="leads-drawer__dl org-dl-grid">
                  <div>
                    <dt>Legal Name</dt>
                    <dd>{selectedOrg.legalName || "—"}</dd>
                  </div>
                  <div>
                    <dt>Legal Structure</dt>
                    <dd>{selectedOrg.legalStructure || "—"}</dd>
                  </div>
                  <div>
                    <dt>Registration No.</dt>
                    <dd>{selectedOrg.registrationNumber || "—"}</dd>
                  </div>
                  <div>
                    <dt>GST Number</dt>
                    <dd>{selectedOrg.gstNumber || "—"}</dd>
                  </div>
                  <div>
                    <dt>PAN Number</dt>
                    <dd>{selectedOrg.panNumber || "—"}</dd>
                  </div>
                </dl>
              </div>

              <div className="org-detail-group">
                <h3>Brand Theme &amp; Metadata</h3>
                <dl className="leads-drawer__dl org-dl-grid">
                  <div className="org-dl-span2">
                    <dt>Brand Palette</dt>
                    <dd className="org-swatches">
                      {[
                        { label: "Primary", color: selectedOrg.primaryColor || "#2457F5" },
                        { label: "Dark", color: selectedOrg.darkColor || "#14213D" },
                        { label: "Light", color: selectedOrg.lightColor || "#F5F7FF" },
                      ].map((sw) => (
                        <span className="org-swatch" key={sw.label}>
                          <i style={{ backgroundColor: sw.color }} aria-hidden="true" />
                          <span>
                            {sw.label}: {sw.color}
                          </span>
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt>Owner</dt>
                    <dd>{formatRefValue(selectedOrg.ownerId)}</dd>
                  </div>
                  <div>
                    <dt>Head Office</dt>
                    <dd>{formatRefValue(selectedOrg.headOfficeLocationId)}</dd>
                  </div>
                  <div>
                    <dt>Created At</dt>
                    <dd>{formatDateTime(selectedOrg.createdAt)}</dd>
                  </div>
                  <div>
                    <dt>Updated At</dt>
                    <dd>{formatDateTime(selectedOrg.updatedAt)}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
