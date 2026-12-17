import { useEffect } from "react";
import { createPortal } from "react-dom";
import {
  buildPartnerWelcomeLink,
  buildPartnerWelcomeMailtoUrl,
  normalizeWebsiteUrl,
  PARTNER_STATUSES,
  type PartnerRecord,
  type PartnerStatus,
} from "../../services/partnersApi";

interface PartnerDetailsModalProps {
  partner: PartnerRecord | null;
  updatingStatus: boolean;
  copiedLink: boolean;
  onClose: () => void;
  onStatusChange: (partner: PartnerRecord, nextStatus: PartnerStatus) => Promise<void>;
  onCopyWelcomeLink: (link: string) => void;
  onEdit: (partner: PartnerRecord) => void;
}

const STATUS_LABELS: Record<PartnerStatus, string> = {
  pending_review: "Pending Review",
  approved: "Approved",
  active: "Active",
};

function getInitials(name?: string): string {
  if (!name) return "PT";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ""}${parts[1][0] || ""}`.toUpperCase();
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

function buildWhatsAppDigits(phone?: string): string {
  if (!phone) return "";
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export default function PartnerDetailsModal({
  partner,
  updatingStatus,
  copiedLink,
  onClose,
  onStatusChange,
  onCopyWelcomeLink,
  onEdit,
}: PartnerDetailsModalProps) {
  useEffect(() => {
    if (!partner) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [partner, onClose]);

  if (!partner || typeof document === "undefined") {
    return null;
  }

  const websiteHref = normalizeWebsiteUrl(partner.websiteUrl || "");
  const waDigits = buildWhatsAppDigits(partner.whatsapp);
  const welcomeLink = buildPartnerWelcomeLink({
    companyName: partner.companyName,
    websiteUrl: partner.websiteUrl,
    contactName: partner.contactName,
    businessEmail: partner.businessEmail,
    partnershipType: partner.partnershipType,
    serviceInterests: partner.serviceInterests,
    commissionTerms: partner.commissionTerms,
  });
  const mailtoUrl = buildPartnerWelcomeMailtoUrl(
    {
      companyName: partner.companyName,
      contactName: partner.contactName,
      businessEmail: partner.businessEmail,
      partnershipType: partner.partnershipType,
      serviceInterests: partner.serviceInterests,
      commissionTerms: partner.commissionTerms,
      status: partner.status,
    },
    welcomeLink
  );

  return createPortal(
    <div
      className="partner-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="partner-modal-title"
      onClick={onClose}
    >
      <article className="partner-modal" onClick={(event) => event.stopPropagation()}>
        <header className="partner-modal__head">
          <button
            type="button"
            className="partner-modal__close"
            aria-label="Close partner details"
            onClick={onClose}
          >
            ×
          </button>

          <div className="partner-modal__identity">
            <span className="partner-modal__avatar" aria-hidden="true">
              {getInitials(partner.companyName)}
            </span>
            <div>
              <div className="partner-modal__badges">
                <span className="partner-modal__chip">{partner.partnershipType}</span>
                <span className={`partner-modal__chip is-${partner.status || "pending_review"}`}>
                  {STATUS_LABELS[partner.status] || "Pending Review"}
                </span>
                <span className="partner-modal__chip">
                  {partner.source === "admin_onboarding" ? "Admin Onboarded" : "Self-Registered"}
                </span>
              </div>
              <h2 id="partner-modal-title">{partner.companyName}</h2>
              <p>
                {partner.contactName} · {partner.role}
              </p>
            </div>
          </div>
        </header>

        <div className="partner-modal__body">
          <div className="partner-modal__actions-bar">
            {waDigits && (
              <a
                href={`https://wa.me/${waDigits}?text=${encodeURIComponent(
                  `Hi ${partner.contactName}, this is the Jervix Technologies Partnerships Desk regarding ${partner.companyName}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ap-pill-btn ap-pill-btn--whatsapp"
              >
                WhatsApp
              </a>
            )}
            <a href={mailtoUrl} className="ap-pill-btn ap-pill-btn--soft">
              Welcome Email
            </a>
            {websiteHref && (
              <a
                href={websiteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="ap-pill-btn ap-pill-btn--soft"
              >
                Visit Website ↗
              </a>
            )}
            <button
              type="button"
              className="ap-pill-btn ap-pill-btn--soft"
              onClick={() => onCopyWelcomeLink(welcomeLink)}
            >
              {copiedLink ? "Link Copied ✓" : "Copy Welcome Link"}
            </button>
          </div>

          <div className="partner-modal__sections">
            <section className="partner-modal__card">
              <h3>Organization &amp; Contact</h3>
              <dl className="partner-modal__dl">
                <div>
                  <dt>Company Name</dt>
                  <dd>{partner.companyName}</dd>
                </div>
                <div>
                  <dt>WhatsApp Number</dt>
                  <dd>
                    <a href={`tel:${partner.whatsapp}`}>{partner.whatsapp}</a>
                  </dd>
                </div>
                <div>
                  <dt>Contact Person</dt>
                  <dd>{partner.contactName}</dd>
                </div>
                <div>
                  <dt>Role / Title</dt>
                  <dd>{partner.role}</dd>
                </div>
                <div className="partner-modal__span2">
                  <dt>Business Email</dt>
                  <dd>
                    <a href={`mailto:${partner.businessEmail}`}>{partner.businessEmail}</a>
                  </dd>
                </div>
                <div className="partner-modal__span2">
                  <dt>Website URL</dt>
                  <dd>
                    {websiteHref ? (
                      <a href={websiteHref} target="_blank" rel="noopener noreferrer">
                        {partner.websiteUrl}
                      </a>
                    ) : (
                      "—"
                    )}
                  </dd>
                </div>
              </dl>
            </section>

            <section className="partner-modal__card">
              <h3>Governance &amp; Status</h3>
              <dl className="partner-modal__dl">
                <div>
                  <dt>Partnership Model</dt>
                  <dd>{partner.partnershipType}</dd>
                </div>
                <div>
                  <dt>NDA Consent</dt>
                  <dd>{partner.ndaAccepted ? "Accepted & Recorded" : "Pending Acceptance"}</dd>
                </div>
                <div>
                  <dt>Registered At</dt>
                  <dd>{formatDateTime(partner.createdAt)}</dd>
                </div>
                <div>
                  <dt>Last Updated</dt>
                  <dd>{formatDateTime(partner.updatedAt)}</dd>
                </div>
                <div className="partner-modal__span2">
                  <dt>Update Partner Status</dt>
                  <dd>
                    <select
                      aria-label="Update partner status"
                      className={`admin-partners-status is-${partner.status || "pending_review"}`}
                      value={partner.status || "pending_review"}
                      disabled={updatingStatus}
                      onChange={(e) => onStatusChange(partner, e.target.value as PartnerStatus)}
                    >
                      {PARTNER_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {STATUS_LABELS[st]}
                        </option>
                      ))}
                    </select>
                  </dd>
                </div>
              </dl>
            </section>
          </div>

          <section className="partner-modal__card">
            <h3>Service Capabilities</h3>
            <div className="partner-modal__tags">
              {partner.serviceInterests?.length ? (
                partner.serviceInterests.map((service) => (
                  <span key={service} className="partner-modal__tag">
                    {service}
                  </span>
                ))
              ) : (
                <span className="partner-modal__muted">No capabilities listed</span>
              )}
            </div>
          </section>

          <div className="partner-modal__notes-grid">
            <section className="partner-modal__card">
              <h3>Commission / Markup Terms</h3>
              <p className="partner-modal__note-box">
                {partner.commissionTerms?.trim() || "No commercial terms assigned yet."}
              </p>
            </section>
            <section className="partner-modal__card">
              <h3>Partner Notes</h3>
              <p className="partner-modal__note-box">
                {partner.notes?.trim() || "No external notes submitted."}
              </p>
            </section>
          </div>

          {partner.internalNotes?.trim() && (
            <section className="partner-modal__card partner-modal__card--internal">
              <h3>Internal Admin Notes (Private)</h3>
              <p className="partner-modal__note-box">{partner.internalNotes}</p>
            </section>
          )}
        </div>

        <footer className="partner-modal__foot">
          <button type="button" className="admin-partners-btn admin-partners-btn--outline" onClick={onClose}>
            Close
          </button>
          <button
            type="button"
            className="admin-partners-btn admin-partners-btn--navy"
            onClick={() => {
              onClose();
              onEdit(partner);
            }}
          >
            Edit Partner &amp; Terms →
          </button>
        </footer>
      </article>
    </div>,
    document.body
  );
}
