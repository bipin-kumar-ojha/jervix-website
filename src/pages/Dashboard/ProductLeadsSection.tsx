import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  PRODUCT_LEAD_STATUSES,
  type ProductLead,
  type ProductLeadStatus,
} from "../../services/productLeadsApi";

interface ProductLeadsSectionProps {
  enquiries: ProductLead[];
  totalCount: number;
  loading: boolean;
  error: string | null;
  bannerMessage: string | null;
  statusFilter: ProductLeadStatus | "";
  productFilter: string;
  enquiryTypeFilter: string;
  searchInput: string;
  updatingId: string | null;
  deletingId: string | null;
  onStatusFilterChange: (next: ProductLeadStatus | "") => void;
  onProductFilterChange: (next: string) => void;
  onEnquiryTypeFilterChange: (next: string) => void;
  onSearchChange: (next: string) => void;
  onStatusUpdate: (lead: ProductLead, nextStatus: ProductLeadStatus) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onRetry: () => void;
}

const STATUS_OPTIONS: Array<{ value: ProductLeadStatus | ""; label: string }> = [
  { value: "", label: "All enquiries" },
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "converted", label: "Converted" },
  { value: "closed", label: "Closed" },
];

const STATUS_LABELS: Record<ProductLeadStatus, string> = {
  new: "New",
  contacted: "Contacted",
  converted: "Converted",
  closed: "Closed",
};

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
  if (!name) return "PE";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "PE";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ""}${parts[1][0] || ""}`.toUpperCase();
}

function buildWhatsAppDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

function getProductAccent(productName?: string): string {
  const key = (productName || "").toLowerCase();
  if (key.includes("jervixmail") || key.includes("mail")) {
    return "linear-gradient(135deg, #065f46, #0d9488)";
  }
  if (key.includes("jervixone") || key.includes("one")) {
    return "linear-gradient(135deg, #0a2540, #2563eb)";
  }
  return "linear-gradient(135deg, #1e293b, #475569)";
}

export default function ProductLeadsSection({
  enquiries,
  totalCount,
  loading,
  error,
  bannerMessage,
  statusFilter,
  productFilter,
  enquiryTypeFilter,
  searchInput,
  updatingId,
  deletingId,
  onStatusFilterChange,
  onProductFilterChange,
  onEnquiryTypeFilterChange,
  onSearchChange,
  onStatusUpdate,
  onDelete,
  onRetry,
}: ProductLeadsSectionProps) {
  const [selectedLead, setSelectedLead] = useState<ProductLead | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);

  useEffect(() => {
    setPage(1);
  }, [statusFilter, productFilter, enquiryTypeFilter, searchInput, limit]);

  useEffect(() => {
    if (!selectedLead) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedLead(null);
        setConfirmDeleteId(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selectedLead]);

  const syncedSelected = useMemo(() => {
    if (!selectedLead) return null;
    return enquiries.find((item) => item._id === selectedLead._id) || selectedLead;
  }, [enquiries, selectedLead]);

  const productOptions = useMemo(() => {
    const values = new Set<string>(["JervixOne", "JervixMail"]);
    enquiries.forEach((item) => {
      if (item.productName?.trim()) values.add(item.productName.trim());
    });
    if (productFilter.trim()) values.add(productFilter.trim());
    return Array.from(values).sort((a, b) => a.localeCompare(b));
  }, [enquiries, productFilter]);

  const enquiryTypeOptions = useMemo(() => {
    const values = new Set<string>();
    enquiries.forEach((item) => {
      if (item.enquiryType?.trim()) values.add(item.enquiryType.trim());
    });
    if (enquiryTypeFilter.trim()) values.add(enquiryTypeFilter.trim());
    return Array.from(values).sort((a, b) => a.localeCompare(b));
  }, [enquiries, enquiryTypeFilter]);

  const summaryCounts = useMemo(() => {
    const counts = { new: 0, contacted: 0, converted: 0, closed: 0 };
    enquiries.forEach((item) => {
      if (item.status in counts) {
        counts[item.status] += 1;
      }
    });
    return counts;
  }, [enquiries]);

  const totalPages = Math.max(1, Math.ceil(enquiries.length / Math.max(1, limit)));
  const currentPage = Math.min(page, totalPages);
  const paginatedEnquiries = useMemo(() => {
    const start = (currentPage - 1) * limit;
    return enquiries.slice(start, start + limit);
  }, [currentPage, enquiries, limit]);

  const handleConfirmDelete = async (id: string) => {
    await onDelete(id);
    setConfirmDeleteId(null);
    if (selectedLead?._id === id) {
      setSelectedLead(null);
    }
  };

  return (
    <>
      <section className="leads-dash__kpis" aria-label="Product enquiries overview">
        <article className="leads-kpi">
          <div className="leads-kpi__head">
            <span>Matching Enquiries</span>
            <span className="leads-kpi__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                <path d="M3.27 6.96 12 12.01l8.73-5.05M12 22.08V12" />
              </svg>
            </span>
          </div>
          <strong>{totalCount}</strong>
          <small>Across product requests</small>
        </article>
        <article className="leads-kpi leads-kpi--blue">
          <div className="leads-kpi__head">
            <span>New</span>
            <span className="leads-kpi__icon leads-kpi__icon--blue" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 5v14m-7-7h14" />
              </svg>
            </span>
          </div>
          <strong>{summaryCounts.new}</strong>
          <small>Awaiting product outreach</small>
        </article>
        <article className="leads-kpi leads-kpi--amber">
          <div className="leads-kpi__head">
            <span>Contacted</span>
            <span className="leads-kpi__icon leads-kpi__icon--amber" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
              </svg>
            </span>
          </div>
          <strong>{summaryCounts.contacted}</strong>
          <small>Demo or pricing active</small>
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
          <strong>{summaryCounts.converted + summaryCounts.closed}</strong>
          <small>
            {summaryCounts.converted} converted · {summaryCounts.closed} closed
          </small>
        </article>
      </section>

      <section className="leads-panel" aria-label="Product enquiries list">
        <div className="leads-toolbar leads-toolbar--stacked">
          <div className="leads-toolbar__tabs-row">
            <div className="leads-tabs" role="tablist" aria-label="Filter by product enquiry status">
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
                placeholder="Search name, organization, product, email, phone..."
                value={searchInput}
                onChange={(event) => onSearchChange(event.target.value)}
                aria-label="Search product enquiries"
              />
            </div>

            <div className="leads-toolbar__selects">
              <select
                aria-label="Filter by product"
                value={productFilter}
                onChange={(event) => onProductFilterChange(event.target.value)}
              >
                <option value="">All products</option>
                {productOptions.map((product) => (
                  <option key={product} value={product}>
                    {product}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by enquiry type"
                value={enquiryTypeFilter}
                onChange={(event) => onEnquiryTypeFilterChange(event.target.value)}
              >
                <option value="">All enquiry types</option>
                {enquiryTypeOptions.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>

              <select
                aria-label="Rows per page"
                value={limit}
                onChange={(event) => setLimit(Number(event.target.value))}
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
            <p>Loading product enquiries...</p>
          </div>
        ) : paginatedEnquiries.length === 0 ? (
          <div className="leads-empty">
            <h3>No product enquiries found</h3>
            <p>
              {statusFilter || productFilter || enquiryTypeFilter || searchInput.trim()
                ? "Try clearing your search or status/product filters."
                : "Product enquiries submitted for JervixOne, JervixMail, and suite products will appear here."}
            </p>
          </div>
        ) : (
          <>
            <div className="leads-table-wrap">
              <table className="leads-table leads-table--compact">
                <thead>
                  <tr>
                    <th>Contact &amp; Organization</th>
                    <th>Email &amp; Phone</th>
                    <th>Product &amp; Enquiry</th>
                    <th>Requirement &amp; Timeline</th>
                    <th>Status</th>
                    <th>Submitted</th>
                    <th className="is-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedEnquiries.map((item) => {
                    const waDigits = buildWhatsAppDigits(item.phone || "");
                    const summaryText = item.requirement || item.projectBrief || "—";
                    const isDeletingThis = deletingId === item._id;

                    return (
                      <tr key={item._id}>
                        <td>
                          <div className="org-identity">
                            <span
                              className="org-avatar"
                              style={{ background: getProductAccent(item.productName) }}
                              aria-hidden="true"
                            >
                              {getInitials(item.name)}
                            </span>
                            <div className="org-identity__text">
                              <button
                                type="button"
                                className="leads-name-btn"
                                onClick={() => {
                                  setSelectedLead(item);
                                  setConfirmDeleteId(null);
                                }}
                              >
                                <strong>{item.name}</strong>
                                <span>
                                  {item.organizationName}
                                  {item.organizationSize ? ` · ${item.organizationSize}` : ""}
                                </span>
                              </button>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="leads-contact-cell">
                            <a href={`mailto:${item.email}`}>{item.email}</a>
                            <div className="product-lead-phone-links">
                              <a href={`tel:${item.phone}`}>{item.phone}</a>
                              {waDigits && (
                                <a
                                  href={`https://wa.me/${waDigits}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  WhatsApp
                                </a>
                              )}
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="leads-interest-cell">
                            <span className="leads-type-badge">{item.productName}</span>
                            <span className="demo-req-utm-meta">
                              {item.enquiryType || item.serviceInterest || "General Enquiry"}
                            </span>
                          </div>
                        </td>
                        <td>
                          <div className="product-lead-req-cell">
                            <p className="demo-req-brief" title={summaryText}>
                              {summaryText}
                            </p>
                            {item.timeline && (
                              <span className="demo-req-utm-meta">Timeline: {item.timeline}</span>
                            )}
                          </div>
                        </td>
                        <td>
                          <select
                            aria-label={`Change status for ${item.name}`}
                            className={`leads-status-select is-${item.status || "new"}`}
                            value={item.status || "new"}
                            disabled={updatingId === item._id || isDeletingThis}
                            onChange={(event) =>
                              onStatusUpdate(item, event.target.value as ProductLeadStatus)
                            }
                          >
                            {PRODUCT_LEAD_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {STATUS_LABELS[st]}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="leads-date-cell">{formatDate(item.createdAt)}</td>
                        <td className="leads-actions-cell">
                          {confirmDeleteId === item._id ? (
                            <div className="leads-confirm-group">
                              <button
                                type="button"
                                className="leads-mini-btn leads-mini-btn--danger"
                                disabled={isDeletingThis}
                                onClick={() => handleConfirmDelete(item._id)}
                              >
                                {isDeletingThis ? "Removing..." : "Confirm"}
                              </button>
                              <button
                                type="button"
                                className="leads-mini-btn"
                                disabled={isDeletingThis}
                                onClick={() => setConfirmDeleteId(null)}
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <div className="leads-row-actions">
                              <button
                                type="button"
                                className="leads-mini-btn leads-mini-btn--view"
                                onClick={() => {
                                  setSelectedLead(item);
                                  setConfirmDeleteId(null);
                                }}
                              >
                                Details
                              </button>
                              <button
                                type="button"
                                className="leads-mini-btn leads-mini-btn--danger-outline"
                                onClick={() => setConfirmDeleteId(item._id)}
                              >
                                Delete
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="leads-mobile-cards">
              {paginatedEnquiries.map((item) => {
                const waDigits = buildWhatsAppDigits(item.phone || "");
                const summaryText = item.requirement || item.projectBrief || "—";
                const isDeletingThis = deletingId === item._id;

                return (
                  <article className="leads-mcard" key={item._id}>
                    <div className="leads-mcard__top">
                      <div className="org-identity">
                        <span
                          className="org-avatar"
                          style={{ background: getProductAccent(item.productName) }}
                          aria-hidden="true"
                        >
                          {getInitials(item.name)}
                        </span>
                        <div className="org-identity__text">
                          <h3>{item.name}</h3>
                          <p>
                            {item.organizationName}
                            {item.organizationSize ? ` · ${item.organizationSize}` : ""}
                          </p>
                        </div>
                      </div>
                      <span className={`leads-pill is-${item.status || "new"}`}>
                        {STATUS_LABELS[item.status] || "New"}
                      </span>
                    </div>

                    <div className="leads-mcard__specs">
                      <div>
                        <span>Product</span>
                        <strong>{item.productName}</strong>
                      </div>
                      <div>
                        <span>Enquiry Type</span>
                        <strong>{item.enquiryType || "—"}</strong>
                      </div>
                      <div>
                        <span>Timeline</span>
                        <strong>{item.timeline || "—"}</strong>
                      </div>
                      <div>
                        <span>Submitted</span>
                        <strong>{formatDate(item.createdAt)}</strong>
                      </div>
                    </div>

                    <p className="demo-req-brief">{summaryText}</p>

                    <div className="leads-mcard__links">
                      <a href={`mailto:${item.email}`}>{item.email}</a>
                      <a href={`tel:${item.phone}`}>Call {item.phone}</a>
                      {waDigits && (
                        <a
                          href={`https://wa.me/${waDigits}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          WhatsApp
                        </a>
                      )}
                    </div>

                    <div className="leads-mcard__actions">
                      <select
                        aria-label={`Change status for ${item.name}`}
                        value={item.status || "new"}
                        disabled={updatingId === item._id || isDeletingThis}
                        onChange={(event) =>
                          onStatusUpdate(item, event.target.value as ProductLeadStatus)
                        }
                      >
                        {PRODUCT_LEAD_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {STATUS_LABELS[st]}
                          </option>
                        ))}
                      </select>
                      {confirmDeleteId === item._id ? (
                        <>
                          <button
                            type="button"
                            className="leads-mini-btn leads-mini-btn--danger"
                            disabled={isDeletingThis}
                            onClick={() => handleConfirmDelete(item._id)}
                          >
                            {isDeletingThis ? "Removing..." : "Confirm"}
                          </button>
                          <button
                            type="button"
                            className="leads-mini-btn"
                            disabled={isDeletingThis}
                            onClick={() => setConfirmDeleteId(null)}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            className="leads-mini-btn leads-mini-btn--view"
                            onClick={() => {
                              setSelectedLead(item);
                              setConfirmDeleteId(null);
                            }}
                          >
                            Details
                          </button>
                          <button
                            type="button"
                            className="leads-mini-btn leads-mini-btn--danger-outline"
                            onClick={() => setConfirmDeleteId(item._id)}
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            <footer className="leads-pagination">
              <span>
                Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong> ·{" "}
                <strong>{enquiries.length}</strong> total
              </span>
              <div className="leads-pagination__btns">
                <button
                  type="button"
                  disabled={currentPage <= 1 || loading}
                  onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={currentPage >= totalPages || loading}
                  onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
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
            aria-labelledby="drawer-product-lead-title"
            onClick={() => {
              setSelectedLead(null);
              setConfirmDeleteId(null);
            }}
          >
            <aside className="leads-drawer org-drawer" onClick={(event) => event.stopPropagation()}>
              <div
                className="org-drawer__cover"
                style={{ background: getProductAccent(syncedSelected.productName) }}
              >
                <button
                  type="button"
                  className="org-drawer__close"
                  aria-label="Close product enquiry details"
                  onClick={() => {
                    setSelectedLead(null);
                    setConfirmDeleteId(null);
                  }}
                >
                  ×
                </button>

                <div className="org-drawer__hero">
                  <div className="org-drawer__logo org-drawer__logo--fallback">
                    {getInitials(syncedSelected.name)}
                  </div>
                  <div className="org-drawer__title-block">
                    <div className="org-drawer__badges">
                      <span className="org-code-chip">{syncedSelected.productName}</span>
                      <span className="org-code-chip">
                        {syncedSelected.enquiryType || "Product Enquiry"}
                      </span>
                      <span className="org-code-chip">
                        {STATUS_LABELS[syncedSelected.status] || "New"}
                      </span>
                    </div>
                    <h2 id="drawer-product-lead-title">{syncedSelected.name}</h2>
                    <p>
                      {syncedSelected.organizationName}
                      {syncedSelected.organizationSize
                        ? ` · ${syncedSelected.organizationSize}`
                        : ""}
                    </p>
                  </div>
                </div>
              </div>

              <div className="leads-drawer__body">
                <div className="leads-drawer__quick">
                  <a href={`mailto:${syncedSelected.email}`}>Email Contact</a>
                  <a href={`tel:${syncedSelected.phone}`}>Call {syncedSelected.phone}</a>
                  {syncedSelected.phone && (
                    <a
                      href={`https://wa.me/${buildWhatsAppDigits(syncedSelected.phone)}?text=${encodeURIComponent(
                        `Hi ${syncedSelected.name}, this is Jervix Technologies following up on your ${syncedSelected.productName} (${syncedSelected.enquiryType || "Product"}) enquiry for ${syncedSelected.organizationName}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      WhatsApp
                    </a>
                  )}
                </div>

                <dl className="leads-drawer__dl org-dl-grid">
                  <div>
                    <dt>Product Name</dt>
                    <dd>{syncedSelected.productName}</dd>
                  </div>
                  <div>
                    <dt>Enquiry Type</dt>
                    <dd>{syncedSelected.enquiryType || "—"}</dd>
                  </div>
                  <div>
                    <dt>Organization</dt>
                    <dd>{syncedSelected.organizationName}</dd>
                  </div>
                  <div>
                    <dt>Organization Size</dt>
                    <dd>{syncedSelected.organizationSize || "—"}</dd>
                  </div>
                  <div>
                    <dt>Contact Name</dt>
                    <dd>{syncedSelected.name}</dd>
                  </div>
                  <div>
                    <dt>Timeline</dt>
                    <dd>{syncedSelected.timeline || "—"}</dd>
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd>{syncedSelected.email}</dd>
                  </div>
                  <div>
                    <dt>Phone</dt>
                    <dd>{syncedSelected.phone}</dd>
                  </div>
                  <div>
                    <dt>Service Interest</dt>
                    <dd>{syncedSelected.serviceInterest || "—"}</dd>
                  </div>
                  <div>
                    <dt>Submitted At</dt>
                    <dd>{formatDateTime(syncedSelected.createdAt)}</dd>
                  </div>
                  <div className="org-dl-span2">
                    <dt>Requirement</dt>
                    <dd className="demo-req-drawer-brief">
                      {syncedSelected.requirement || "—"}
                    </dd>
                  </div>
                  <div className="org-dl-span2">
                    <dt>Project Brief</dt>
                    <dd className="demo-req-drawer-brief">
                      {syncedSelected.projectBrief || "—"}
                    </dd>
                  </div>
                </dl>

                <div className="leads-drawer__form">
                  <h3>Manage Product Enquiry</h3>
                  <label>
                    <span>Current Status</span>
                    <select
                      value={syncedSelected.status || "new"}
                      disabled={updatingId === syncedSelected._id}
                      onChange={(event) =>
                        onStatusUpdate(syncedSelected, event.target.value as ProductLeadStatus)
                      }
                    >
                      {PRODUCT_LEAD_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {STATUS_LABELS[st]}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="leads-drawer__form-actions">
                    {confirmDeleteId === syncedSelected._id ? (
                      <div className="leads-confirm-group">
                        <button
                          type="button"
                          className="leads-btn leads-btn--danger"
                          disabled={deletingId === syncedSelected._id}
                          onClick={() => handleConfirmDelete(syncedSelected._id)}
                        >
                          {deletingId === syncedSelected._id
                            ? "Deleting..."
                            : "Confirm Delete"}
                        </button>
                        <button
                          type="button"
                          className="leads-btn leads-btn--ghost"
                          disabled={deletingId === syncedSelected._id}
                          onClick={() => setConfirmDeleteId(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="leads-btn leads-btn--danger"
                        onClick={() => setConfirmDeleteId(syncedSelected._id)}
                      >
                        Delete Enquiry
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </aside>
          </div>,
          document.body
        )}
    </>
  );
}
