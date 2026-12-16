import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  DEMO_REQUEST_STATUSES,
  type DemoRequestPagination,
  type DemoRequestRecord,
  type DemoRequestStatus,
} from "../../services/demoRequestsApi";

interface DemoRequestsSectionProps {
  requests: DemoRequestRecord[];
  pagination: DemoRequestPagination;
  loading: boolean;
  error: string | null;
  bannerMessage: string | null;
  statusFilter: DemoRequestStatus | "";
  sourceFilter: string;
  searchInput: string;
  updatingId: string | null;
  onStatusFilterChange: (next: DemoRequestStatus | "") => void;
  onSourceFilterChange: (next: string) => void;
  onSearchChange: (next: string) => void;
  onLimitChange: (next: number) => void;
  onPageChange: (next: number) => void;
  onStatusUpdate: (request: DemoRequestRecord, nextStatus: DemoRequestStatus) => Promise<void>;
  onRetry: () => void;
}

const STATUS_OPTIONS: Array<{ value: DemoRequestStatus | ""; label: string }> = [
  { value: "", label: "All requests" },
  { value: "pending", label: "Pending" },
  { value: "in_progress", label: "In Progress" },
  { value: "preview_live", label: "Homepage Live" },
  { value: "converted", label: "Converted" },
  { value: "closed", label: "Closed" },
];

const STATUS_LABELS: Record<DemoRequestStatus, string> = {
  pending: "Pending",
  in_progress: "In Progress",
  preview_live: "Homepage Live",
  converted: "Converted",
  closed: "Closed",
};

const SOURCE_LABELS: Record<string, string> = {
  visiting_card: "Visiting Card",
  connect_page: "Connect Page",
  home_page: "Home Page",
};

function formatSourceLabel(source?: string): string {
  const clean = (source || "").trim();
  if (!clean) return "Home Page";
  return SOURCE_LABELS[clean] || clean.replace(/[_-]+/g, " ");
}

function formatDate(iso?: string): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatDateTime(iso?: string): string {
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
  if (!name) return "DR";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ""}${parts[1][0] || ""}`.toUpperCase();
}

function buildWhatsAppDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

function extractUrlFromText(text?: string): string | null {
  if (!text) return null;
  const match = text.match(/https?:\/\/[^\s,;)]+/i);
  return match ? match[0] : null;
}

export default function DemoRequestsSection({
  requests,
  pagination,
  loading,
  error,
  bannerMessage,
  statusFilter,
  sourceFilter,
  searchInput,
  updatingId,
  onStatusFilterChange,
  onSourceFilterChange,
  onSearchChange,
  onLimitChange,
  onPageChange,
  onStatusUpdate,
  onRetry,
}: DemoRequestsSectionProps) {
  const [selectedRequest, setSelectedRequest] = useState<DemoRequestRecord | null>(null);

  useEffect(() => {
    if (!selectedRequest) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedRequest(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selectedRequest]);

  const syncedSelected = useMemo(() => {
    if (!selectedRequest) return null;
    return requests.find((item) => item._id === selectedRequest._id) || selectedRequest;
  }, [requests, selectedRequest]);

  const summaryCounts = useMemo(() => {
    const counts = { pending: 0, active: 0, convertedOrClosed: 0 };
    requests.forEach((req) => {
      if (req.status === "pending") counts.pending += 1;
      else if (req.status === "in_progress" || req.status === "preview_live") counts.active += 1;
      else if (req.status === "converted" || req.status === "closed") counts.convertedOrClosed += 1;
    });
    return counts;
  }, [requests]);

  const externalBusinessUrl = syncedSelected
    ? extractUrlFromText(syncedSelected.businessInfo)
    : null;

  return (
    <>
      <section className="leads-dash__kpis" aria-label="Website demo requests overview">
        <article className="leads-kpi">
          <div className="leads-kpi__head">
            <span>Matching Requests</span>
            <span className="leads-kpi__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="16" rx="3" />
                <path d="M3 9h18M8 14h4m-4 3h8" />
              </svg>
            </span>
          </div>
          <strong>{pagination.total}</strong>
          <small>Homepage booking leads</small>
        </article>
        <article className="leads-kpi leads-kpi--amber">
          <div className="leads-kpi__head">
            <span>Pending (this page)</span>
            <span className="leads-kpi__icon leads-kpi__icon--amber" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
            </span>
          </div>
          <strong>{summaryCounts.pending}</strong>
          <small>Within 24h queue</small>
        </article>
        <article className="leads-kpi leads-kpi--blue">
          <div className="leads-kpi__head">
            <span>In Progress &amp; Live</span>
            <span className="leads-kpi__icon leads-kpi__icon--blue" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
            </span>
          </div>
          <strong>{summaryCounts.active}</strong>
          <small>Building or delivered</small>
        </article>
        <article className="leads-kpi leads-kpi--green">
          <div className="leads-kpi__head">
            <span>Converted / Closed</span>
            <span className="leads-kpi__icon leads-kpi__icon--green" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </span>
          </div>
          <strong>{summaryCounts.convertedOrClosed}</strong>
          <small>On current page</small>
        </article>
      </section>

      <section className="leads-panel" aria-label="Website demo requests list">
        <div className="leads-toolbar leads-toolbar--stacked">
          <div className="leads-toolbar__tabs-row">
            <div className="leads-tabs" role="tablist" aria-label="Filter by request status">
              {STATUS_OPTIONS.map((opt) => {
                const isActive = statusFilter === opt.value;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`leads-tab${isActive ? " is-active" : ""}`}
                    onClick={() => onStatusFilterChange(opt.value)}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="leads-toolbar__controls">
            <div className="leads-search">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                type="search"
                placeholder="Search founder, company, WhatsApp, UTM..."
                value={searchInput}
                onChange={(event) => onSearchChange(event.target.value)}
                aria-label="Search demo requests"
              />
            </div>

            <div className="leads-toolbar__selects">
              <select
                aria-label="Filter by source"
                value={sourceFilter}
                onChange={(event) => onSourceFilterChange(event.target.value)}
              >
                <option value="">All sources</option>
                <option value="visiting_card">Visiting Card</option>
                <option value="connect_page">Connect Page</option>
                <option value="home_page">Home Page</option>
              </select>

              <select
                aria-label="Requests per page"
                value={pagination.limit}
                onChange={(event) => onLimitChange(Number(event.target.value))}
              >
                <option value={10}>10 / page</option>
                <option value={20}>20 / page</option>
                <option value={50}>50 / page</option>
                <option value={100}>100 / page</option>
              </select>
            </div>
          </div>
        </div>

        {bannerMessage && (
          <div className="leads-notice leads-notice--success" role="status">
            {bannerMessage}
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
            <p>Loading website demo requests...</p>
          </div>
        ) : requests.length === 0 ? (
          <div className="leads-empty">
            <h3>No demo requests found</h3>
            <p>
              {statusFilter || sourceFilter || searchInput.trim()
                ? "Try clearing your search or status/source filters."
                : "Free homepage requests submitted on the website will appear here."}
            </p>
          </div>
        ) : (
          <>
            <div className="leads-table-wrap">
              <table className="leads-table">
                <thead>
                  <tr>
                    <th>Founder &amp; Company</th>
                    <th>WhatsApp</th>
                    <th>Business Info</th>
                    <th>Source &amp; UTM</th>
                    <th>Status</th>
                    <th>Requested</th>
                    <th className="is-right">Details</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map((item) => {
                    const waDigits = buildWhatsAppDigits(item.whatsapp || "");
                    return (
                      <tr key={item._id}>
                        <td>
                          <div className="org-identity">
                            <span
                              className="org-avatar"
                              style={{
                                background: "linear-gradient(135deg, #0a2540, #2457f5)",
                              }}
                              aria-hidden="true"
                            >
                              {getInitials(item.founderName)}
                            </span>
                            <div className="org-identity__text">
                              <button
                                type="button"
                                className="leads-name-btn"
                                onClick={() => setSelectedRequest(item)}
                              >
                                <strong>{item.founderName}</strong>
                                <span>{item.companyName}</span>
                              </button>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="leads-contact-cell">
                            <a
                              href={`https://wa.me/${waDigits}`}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {item.whatsapp}
                            </a>
                            <a href={`tel:${item.whatsapp}`}>Call direct</a>
                          </div>
                        </td>
                        <td>
                          <p className="demo-req-brief" title={item.businessInfo}>
                            {item.businessInfo}
                          </p>
                        </td>
                        <td>
                          <div className="leads-interest-cell">
                            <span className="leads-type-badge">
                              {formatSourceLabel(item.source)}
                            </span>
                            {(item.utmSource || item.utmMedium || item.utmCampaign) && (
                              <span className="demo-req-utm-meta">
                                {[item.utmSource, item.utmMedium, item.utmCampaign]
                                  .filter(Boolean)
                                  .join(" · ")}
                              </span>
                            )}
                          </div>
                        </td>
                        <td>
                          <select
                            aria-label={`Change status for ${item.founderName}`}
                            className={`leads-status-select is-demo-${item.status || "pending"}`}
                            value={item.status || "pending"}
                            disabled={updatingId === item._id}
                            onChange={(event) =>
                              onStatusUpdate(item, event.target.value as DemoRequestStatus)
                            }
                          >
                            {DEMO_REQUEST_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {STATUS_LABELS[st]}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="leads-date-cell">{formatDate(item.createdAt)}</td>
                        <td className="leads-actions-cell">
                          <button
                            type="button"
                            className="leads-mini-btn leads-mini-btn--view"
                            onClick={() => setSelectedRequest(item)}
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
              {requests.map((item) => {
                const waDigits = buildWhatsAppDigits(item.whatsapp || "");
                return (
                  <article className="leads-mcard" key={item._id}>
                    <div className="leads-mcard__top">
                      <div className="org-identity">
                        <span
                          className="org-avatar"
                          style={{
                            background: "linear-gradient(135deg, #0a2540, #2457f5)",
                          }}
                          aria-hidden="true"
                        >
                          {getInitials(item.founderName)}
                        </span>
                        <div className="org-identity__text">
                          <h3>{item.founderName}</h3>
                          <p>{item.companyName}</p>
                        </div>
                      </div>
                      <span className={`leads-pill is-demo-${item.status || "pending"}`}>
                        {STATUS_LABELS[item.status] || "Pending"}
                      </span>
                    </div>

                    <div className="leads-mcard__specs">
                      <div>
                        <span>Source</span>
                        <strong>{formatSourceLabel(item.source)}</strong>
                      </div>
                      <div>
                        <span>Requested</span>
                        <strong>{formatDate(item.createdAt)}</strong>
                      </div>
                    </div>

                    <p className="demo-req-brief">{item.businessInfo}</p>

                    <div className="leads-mcard__links">
                      <a
                        href={`https://wa.me/${waDigits}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        WhatsApp {item.whatsapp}
                      </a>
                      <a href={`tel:${item.whatsapp}`}>Call</a>
                    </div>

                    <div className="leads-mcard__actions">
                      <select
                        aria-label={`Change status for ${item.founderName}`}
                        value={item.status || "pending"}
                        disabled={updatingId === item._id}
                        onChange={(event) =>
                          onStatusUpdate(item, event.target.value as DemoRequestStatus)
                        }
                      >
                        {DEMO_REQUEST_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {STATUS_LABELS[st]}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        className="leads-mini-btn leads-mini-btn--view"
                        onClick={() => setSelectedRequest(item)}
                      >
                        Details
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            <footer className="leads-pagination">
              <span>
                Page <strong>{pagination.page}</strong> of{" "}
                <strong>{pagination.totalPages}</strong> · <strong>{pagination.total}</strong>{" "}
                total
              </span>
              <div className="leads-pagination__btns">
                <button
                  type="button"
                  disabled={pagination.page <= 1 || loading}
                  onClick={() => onPageChange(Math.max(1, pagination.page - 1))}
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={pagination.page >= pagination.totalPages || loading}
                  onClick={() =>
                    onPageChange(Math.min(pagination.totalPages, pagination.page + 1))
                  }
                >
                  Next
                </button>
              </div>
            </footer>
          </>
        )}
      </section>

      {syncedSelected &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="leads-drawer-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-demo-title"
            onClick={() => setSelectedRequest(null)}
          >
            <aside className="leads-drawer org-drawer" onClick={(event) => event.stopPropagation()}>
              <div
                className="org-drawer__cover"
                style={{
                  background: "linear-gradient(135deg, #071b30 0%, #2457f5 100%)",
                }}
              >
                <button
                  type="button"
                  className="org-drawer__close"
                  aria-label="Close demo request details"
                  onClick={() => setSelectedRequest(null)}
                >
                  ×
                </button>

                <div className="org-drawer__hero">
                  <div className="org-drawer__logo org-drawer__logo--fallback">
                    {getInitials(syncedSelected.founderName)}
                  </div>
                  <div className="org-drawer__title-block">
                    <div className="org-drawer__badges">
                      <span className="org-code-chip">
                        {formatSourceLabel(syncedSelected.source)}
                      </span>
                      <span className="org-code-chip">
                        {STATUS_LABELS[syncedSelected.status] || "Pending"}
                      </span>
                    </div>
                    <h2 id="drawer-demo-title">{syncedSelected.founderName}</h2>
                    <p>{syncedSelected.companyName}</p>
                  </div>
                </div>
              </div>

              <div className="leads-drawer__body">
                <div className="leads-drawer__quick">
                  <a
                    href={`https://wa.me/${buildWhatsAppDigits(syncedSelected.whatsapp || "")}?text=${encodeURIComponent(
                      `Hi ${syncedSelected.founderName}, this is Jervix Technologies following up on your Free Business Homepage request for ${syncedSelected.companyName}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                  <a href={`tel:${syncedSelected.whatsapp}`}>Call</a>
                  {externalBusinessUrl && (
                    <a href={externalBusinessUrl} target="_blank" rel="noopener noreferrer">
                      Visit Link
                    </a>
                  )}
                </div>

                <dl className="leads-drawer__dl org-dl-grid">
                  <div>
                    <dt>Founder Name</dt>
                    <dd>{syncedSelected.founderName}</dd>
                  </div>
                  <div>
                    <dt>Company / Startup</dt>
                    <dd>{syncedSelected.companyName}</dd>
                  </div>
                  <div>
                    <dt>WhatsApp Number</dt>
                    <dd>{syncedSelected.whatsapp}</dd>
                  </div>
                  <div>
                    <dt>Lead Source</dt>
                    <dd>{formatSourceLabel(syncedSelected.source)}</dd>
                  </div>
                  <div>
                    <dt>UTM Source</dt>
                    <dd>{syncedSelected.utmSource || "—"}</dd>
                  </div>
                  <div>
                    <dt>UTM Medium</dt>
                    <dd>{syncedSelected.utmMedium || "—"}</dd>
                  </div>
                  <div>
                    <dt>UTM Campaign</dt>
                    <dd>{syncedSelected.utmCampaign || "—"}</dd>
                  </div>
                  <div>
                    <dt>Requested At</dt>
                    <dd>{formatDateTime(syncedSelected.createdAt)}</dd>
                  </div>
                  <div className="org-dl-span2">
                    <dt>Business Overview / Website Link</dt>
                    <dd className="demo-req-drawer-brief">{syncedSelected.businessInfo}</dd>
                  </div>
                </dl>

                <div className="leads-drawer__form">
                  <h3>Update Request Status</h3>
                  <label>
                    <span>Current Status</span>
                    <select
                      value={syncedSelected.status || "pending"}
                      disabled={updatingId === syncedSelected._id}
                      onChange={(event) =>
                        onStatusUpdate(
                          syncedSelected,
                          event.target.value as DemoRequestStatus
                        )
                      }
                    >
                      {DEMO_REQUEST_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {STATUS_LABELS[st]}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>
            </aside>
          </div>,
          document.body
        )}
    </>
  );
}
