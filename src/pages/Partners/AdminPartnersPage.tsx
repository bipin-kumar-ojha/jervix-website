import { useCallback, useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import SeoHead from "../../components/SEO/SeoHead";
import { siteUrl } from "../../data/services";
import {
  ALLOWED_ADMIN_EMAIL,
  AUTH_CHANGE_EVENT,
  getAdminSession,
  logoutAdmin,
  type AdminSession,
} from "../../services/leadsApi";
import {
  buildPartnerWelcomeLink,
  buildPartnerWelcomeMailtoUrl,
  createAdminPartner,
  getPartnersList,
  PARTNER_SERVICES,
  PARTNER_STATUSES,
  PARTNERSHIP_TYPES,
  updateAdminPartner,
  type PartnerRecord,
  type PartnershipType,
  type PartnerStatus,
} from "../../services/partnersApi";
import "./AdminPartnersPage.scss";

const STATUS_LABELS: Record<PartnerStatus, string> = {
  pending_review: "Pending Review",
  approved: "Approved",
  active: "Active",
};

const COMMISSION_PRESETS = [
  "15% referral commission on billed milestones",
  "20% white-label partner margin",
  "Wholesale agency rate card + priority SLA",
];

function buildWhatsAppDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export default function AdminPartnersPage() {
  const navigate = useNavigate();
  const [session, setSession] = useState<AdminSession | null>(() => getAdminSession());

  const [partners, setPartners] = useState<PartnerRecord[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<PartnerStatus | "">("");
  const [filterType, setFilterType] = useState<PartnershipType | "">("");
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [editingPartnerId, setEditingPartnerId] = useState<string | null>(null);
  const [companyName, setCompanyName] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [contactName, setContactName] = useState("");
  const [role, setRole] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [partnershipType, setPartnershipType] = useState<PartnershipType>(
    "White-Label Delivery Partner"
  );
  const [serviceInterests, setServiceInterests] = useState<string[]>([
    "AI Development",
    "Web Applications",
  ]);
  const [notes, setNotes] = useState("");
  const [ndaAccepted, setNdaAccepted] = useState(true);
  const [status, setStatus] = useState<PartnerStatus>("approved");
  const [commissionTerms, setCommissionTerms] = useState("");
  const [internalNotes, setInternalNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [bannerMessage, setBannerMessage] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    const syncSession = () => setSession(getAdminSession());
    window.addEventListener(AUTH_CHANGE_EVENT, syncSession);
    window.addEventListener("storage", syncSession);
    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, syncSession);
      window.removeEventListener("storage", syncSession);
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
    }, 300);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  const fetchPartners = useCallback(async () => {
    if (!getAdminSession()) return;
    setLoadingList(true);
    setListError(null);
    try {
      const list = await getPartnersList({
        status: filterStatus,
        partnershipType: filterType,
        search: debouncedSearch,
      });
      setPartners(list);
    } catch (err) {
      if (!getAdminSession()) {
        setSession(null);
        navigate("/login", { state: { from: "/admin/partners" }, replace: true });
        return;
      }
      setListError(err instanceof Error ? err.message : "Could not load partner directory.");
    } finally {
      setLoadingList(false);
    }
  }, [debouncedSearch, filterStatus, filterType, navigate]);

  useEffect(() => {
    fetchPartners();
  }, [fetchPartners]);

  const kpis = useMemo(() => {
    const counts = { total: partners.length, pending_review: 0, approved: 0, active: 0 };
    partners.forEach((p) => {
      if (p.status === "pending_review") counts.pending_review += 1;
      else if (p.status === "approved") counts.approved += 1;
      else if (p.status === "active") counts.active += 1;
    });
    return counts;
  }, [partners]);

  const welcomeLink = useMemo(
    () =>
      buildPartnerWelcomeLink({
        companyName: companyName.trim(),
        websiteUrl: websiteUrl.trim(),
        contactName: contactName.trim(),
        businessEmail: businessEmail.trim(),
        partnershipType,
        serviceInterests,
        commissionTerms: commissionTerms.trim(),
      }),
    [
      businessEmail,
      commissionTerms,
      companyName,
      contactName,
      partnershipType,
      serviceInterests,
      websiteUrl,
    ]
  );

  const welcomeMailtoUrl = useMemo(
    () =>
      buildPartnerWelcomeMailtoUrl(
        {
          companyName: companyName.trim() || "Partner Organization",
          contactName: contactName.trim() || "Partner Team",
          businessEmail: businessEmail.trim(),
          partnershipType,
          serviceInterests,
          commissionTerms: commissionTerms.trim(),
          status,
        },
        welcomeLink
      ),
    [
      businessEmail,
      commissionTerms,
      companyName,
      contactName,
      partnershipType,
      serviceInterests,
      status,
      welcomeLink,
    ]
  );

  if (!session || session.user.email !== ALLOWED_ADMIN_EMAIL) {
    return <Navigate to="/login" state={{ from: "/admin/partners" }} replace />;
  }

  const toggleService = (service: string) => {
    setServiceInterests((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service]
    );
  };

  const resetForm = () => {
    setEditingPartnerId(null);
    setCompanyName("");
    setWebsiteUrl("");
    setContactName("");
    setRole("");
    setBusinessEmail("");
    setWhatsapp("");
    setPartnershipType("White-Label Delivery Partner");
    setServiceInterests(["AI Development", "Web Applications"]);
    setNotes("");
    setNdaAccepted(true);
    setStatus("approved");
    setCommissionTerms("");
    setInternalNotes("");
    setFormError(null);
  };

  const handleLoadIntoForm = (partner: PartnerRecord) => {
    setEditingPartnerId(partner._id);
    setCompanyName(partner.companyName || "");
    setWebsiteUrl(partner.websiteUrl || "");
    setContactName(partner.contactName || "");
    setRole(partner.role || "");
    setBusinessEmail(partner.businessEmail || "");
    setWhatsapp(partner.whatsapp || "");
    setPartnershipType(
      PARTNERSHIP_TYPES.includes(partner.partnershipType)
        ? partner.partnershipType
        : "White-Label Delivery Partner"
    );
    setServiceInterests(partner.serviceInterests?.length ? partner.serviceInterests : []);
    setNotes(partner.notes || "");
    setNdaAccepted(Boolean(partner.ndaAccepted));
    setStatus(partner.status || "pending_review");
    setCommissionTerms(partner.commissionTerms || "");
    setInternalNotes(partner.internalNotes || "");
    setFormError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCopyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      setFormError("Unable to copy automatically—please copy manually from the field.");
    }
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

    if (!cleanCompany || !cleanWebsite || !cleanContact || !cleanRole || !cleanEmail || !cleanWhatsapp) {
      setFormError("Please complete all required company and partner contact fields.");
      return;
    }

    if (serviceInterests.length === 0) {
      setFormError("Please select at least one service capability.");
      return;
    }

    setFormError(null);
    setSubmitting(true);

    const payload = {
      companyName: cleanCompany,
      websiteUrl: cleanWebsite,
      contactName: cleanContact,
      role: cleanRole,
      businessEmail: cleanEmail,
      whatsapp: cleanWhatsapp,
      partnershipType,
      serviceInterests,
      notes: notes.trim(),
      ndaAccepted,
      status,
      commissionTerms: commissionTerms.trim(),
      internalNotes: internalNotes.trim(),
    };

    try {
      if (editingPartnerId) {
        const updated = await updateAdminPartner(editingPartnerId, payload);
        setPartners((prev) =>
          prev.map((item) => (item._id === editingPartnerId ? { ...item, ...updated } : item))
        );
        setBannerMessage(`Updated onboarding record for ${cleanCompany}.`);
      } else {
        const created = await createAdminPartner(payload);
        setPartners((prev) => [created, ...prev]);
        setBannerMessage(
          `Onboarded ${cleanCompany} with status "${STATUS_LABELS[status]}".`
        );
      }
      window.setTimeout(() => setBannerMessage(null), 3200);
    } catch (err) {
      if (!getAdminSession()) {
        navigate("/login", { state: { from: "/admin/partners" }, replace: true });
        return;
      }
      setFormError(err instanceof Error ? err.message : "Failed to save partner record.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleQuickStatusChange = async (partner: PartnerRecord, nextStatus: PartnerStatus) => {
    setUpdatingId(partner._id);
    try {
      const updated = await updateAdminPartner(partner._id, { status: nextStatus });
      setPartners((prev) =>
        prev.map((item) =>
          item._id === partner._id ? { ...item, ...updated, status: nextStatus } : item
        )
      );
      setBannerMessage(`${partner.companyName} moved to ${STATUS_LABELS[nextStatus]}.`);
      window.setTimeout(() => setBannerMessage(null), 2600);
    } catch (err) {
      setListError(err instanceof Error ? err.message : "Could not update partner status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleLogout = async () => {
    await logoutAdmin();
    navigate("/login", { replace: true });
  };

  const waDigits = buildWhatsAppDigits(whatsapp);
  const shareWhatsAppUrl = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(
        `Hi ${contactName || "Partner"}, welcome to the Jervix Technologies Partner Network! Complete or review your ${partnershipType} onboarding here: ${welcomeLink}`
      )}`
    : null;

  return (
    <main className="admin-partners">
      <SeoHead
        title="Admin Partner Onboarding | Jervix Technologies"
        description="Protected admin partner onboarding and commercial management console for Jervix Technologies."
        canonicalUrl={`${siteUrl}/admin/partners`}
        ogImage={`${siteUrl}/assets/logo.png`}
        robots="noindex, nofollow"
      />

      <section className="admin-partners-hero">
        <div className="admin-partners__shell">
          <div className="admin-partners-hero__top">
            <div className="admin-partners-hero__copy">
              <span className="admin-partners-hero__pill">
                <span className="admin-partners-hero__dot" aria-hidden="true" />
                Private Admin Console
              </span>
              <h1>
                Partner <span>Onboarding Desk</span>
              </h1>
              <p>
                Manually onboard confirmed agencies, referral partners, and strategic tech firms
                with status tracking, commission terms, and shareable welcome links.
              </p>
            </div>

            <div className="admin-partners-hero__actions">
              <Link to="/dashboard" className="admin-partners-btn admin-partners-btn--ghost">
                ← Admin Dashboard
              </Link>
              <Link to="/partners" className="admin-partners-btn admin-partners-btn--ghost">
                Public /partners
              </Link>
              <button
                type="button"
                className="admin-partners-btn admin-partners-btn--primary"
                onClick={handleLogout}
              >
                Log out
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="admin-partners__shell admin-partners__body">
        <section className="admin-partners__kpis" aria-label="Partner metrics">
          <article className="admin-kpi">
            <span>Total Partners</span>
            <strong>{kpis.total}</strong>
            <small>All registered profiles</small>
          </article>
          <article className="admin-kpi admin-kpi--amber">
            <span>Pending Review</span>
            <strong>{kpis.pending_review}</strong>
            <small>Awaiting NDA or call</small>
          </article>
          <article className="admin-kpi admin-kpi--blue">
            <span>Approved</span>
            <strong>{kpis.approved}</strong>
            <small>Ready for pilot kickoff</small>
          </article>
          <article className="admin-kpi admin-kpi--green">
            <span>Active Partners</span>
            <strong>{kpis.active}</strong>
            <small>Live delivery / referrals</small>
          </article>
        </section>

        {bannerMessage && (
          <div className="admin-partners-notice admin-partners-notice--success" role="status">
            {bannerMessage}
          </div>
        )}

        <div className="admin-partners__grid">
          <section className="admin-partners-card" aria-labelledby="admin-partner-form-heading">
            <div className="admin-partners-card__head">
              <div>
                <h2 id="admin-partner-form-heading">
                  {editingPartnerId ? "Update Confirmed Partner" : "Onboard Confirmed Partner"}
                </h2>
                <p>
                  Configure partner status, commercial markup/commission terms, and internal vetting
                  notes.
                </p>
              </div>
              {editingPartnerId && (
                <button
                  type="button"
                  className="admin-partners-btn admin-partners-btn--outline"
                  onClick={resetForm}
                >
                  + New Partner
                </button>
              )}
            </div>

            <form className="admin-partners-form" onSubmit={handleSubmit} noValidate>
              <div className="admin-partners-form__row">
                <div className="admin-partners-field">
                  <label htmlFor="ap-company">
                    Company Name <span>*</span>
                  </label>
                  <input
                    id="ap-company"
                    type="text"
                    placeholder="e.g. Apex Digital Studio"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    required
                  />
                </div>
                <div className="admin-partners-field">
                  <label htmlFor="ap-website">
                    Website URL <span>*</span>
                  </label>
                  <input
                    id="ap-website"
                    type="url"
                    placeholder="https://apexdigital.example"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="admin-partners-form__row">
                <div className="admin-partners-field">
                  <label htmlFor="ap-contact">
                    Contact Person Name <span>*</span>
                  </label>
                  <input
                    id="ap-contact"
                    type="text"
                    placeholder="e.g. Siddharth Rao"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    required
                  />
                </div>
                <div className="admin-partners-field">
                  <label htmlFor="ap-role">
                    Role <span>*</span>
                  </label>
                  <input
                    id="ap-role"
                    type="text"
                    placeholder="e.g. Founder & Managing Partner"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="admin-partners-form__row">
                <div className="admin-partners-field">
                  <label htmlFor="ap-email">
                    Business Email <span>*</span>
                  </label>
                  <input
                    id="ap-email"
                    type="email"
                    placeholder="partner@company.com"
                    value={businessEmail}
                    onChange={(e) => setBusinessEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="admin-partners-field">
                  <label htmlFor="ap-whatsapp">
                    WhatsApp Number <span>*</span>
                  </label>
                  <input
                    id="ap-whatsapp"
                    type="tel"
                    placeholder="+91 98XXXXXXXX"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="admin-partners-form__row">
                <div className="admin-partners-field">
                  <label htmlFor="ap-type">
                    Partnership Type <span>*</span>
                  </label>
                  <select
                    id="ap-type"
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

                <div className="admin-partners-field">
                  <label htmlFor="ap-status">
                    Onboarding Status <span>*</span>
                  </label>
                  <select
                    id="ap-status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value as PartnerStatus)}
                  >
                    {PARTNER_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {STATUS_LABELS[st]} ({st})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <fieldset className="admin-partners-fieldset">
                <legend>
                  Service Interest <span>*</span>
                </legend>
                <div className="admin-partners-services">
                  {PARTNER_SERVICES.map((service) => {
                    const selected = serviceInterests.includes(service);
                    return (
                      <label
                        key={service}
                        className={`admin-partners-chip${selected ? " is-selected" : ""}`}
                      >
                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={() => toggleService(service)}
                        />
                        <span>{service}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="admin-partners-field">
                <label htmlFor="ap-terms">Commission / Markup Terms</label>
                <input
                  id="ap-terms"
                  type="text"
                  placeholder="e.g. 15% referral commission or 20% white-label margin"
                  value={commissionTerms}
                  onChange={(e) => setCommissionTerms(e.target.value)}
                />
                <div className="admin-partners-presets">
                  {COMMISSION_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setCommissionTerms(preset)}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="admin-partners-form__row">
                <div className="admin-partners-field">
                  <label htmlFor="ap-notes">Partner Notes (Shared / Optional)</label>
                  <textarea
                    id="ap-notes"
                    rows={3}
                    placeholder="Scope focus, initial pilot requirement, or timezone preferences..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>
                <div className="admin-partners-field">
                  <label htmlFor="ap-internal-notes">Internal Admin Notes (Private)</label>
                  <textarea
                    id="ap-internal-notes"
                    rows={3}
                    placeholder="NDA execution date, commercial approval summary, billing contacts..."
                    value={internalNotes}
                    onChange={(e) => setInternalNotes(e.target.value)}
                  />
                </div>
              </div>

              <label className="admin-partners-check">
                <input
                  type="checkbox"
                  checked={ndaAccepted}
                  onChange={(e) => setNdaAccepted(e.target.checked)}
                />
                <span>Mutual NDA &amp; Confidentiality terms acknowledged / on file</span>
              </label>

              {formError && (
                <p className="admin-partners-notice admin-partners-notice--error" role="alert">
                  {formError}
                </p>
              )}

              <div className="admin-partners-form__submit-row">
                <button
                  type="submit"
                  className="admin-partners-btn admin-partners-btn--navy"
                  disabled={submitting}
                >
                  {submitting
                    ? "Saving Partner..."
                    : editingPartnerId
                      ? "Save Partner Changes"
                      : "Save & Onboard Partner"}
                </button>
                <button
                  type="button"
                  className="admin-partners-btn admin-partners-btn--outline"
                  onClick={resetForm}
                >
                  Clear Form
                </button>
              </div>
            </form>
          </section>

          <aside className="admin-partners-share-card" aria-label="Welcome onboarding share tools">
            <span className="admin-partners-share-card__eyebrow">Partner Welcome Kit</span>
            <h3>Share Pre-Filled Onboarding Link</h3>
            <p>
              Send a customized <code>/partners</code> welcome URL or pre-filled email invite
              directly to <strong>{contactName.trim() || "your partner contact"}</strong>.
            </p>

            <div className="admin-partners-share-card__link-box">
              <label htmlFor="welcome-url-preview">Pre-filled Onboarding URL</label>
              <input id="welcome-url-preview" type="text" readOnly value={welcomeLink} />
            </div>

            <div className="admin-partners-share-card__actions">
              <button
                type="button"
                className="admin-partners-btn admin-partners-btn--navy"
                onClick={() => handleCopyText(welcomeLink, "link")}
              >
                {copiedKey === "link" ? "Copied Welcome Link ✓" : "Copy Welcome Onboarding Link"}
              </button>

              <a
                href={welcomeMailtoUrl}
                className="admin-partners-btn admin-partners-btn--outline"
              >
                Open Pre-filled Welcome Email
              </a>

              {shareWhatsAppUrl && (
                <a
                  href={shareWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="admin-partners-btn admin-partners-btn--whatsapp"
                >
                  Send Welcome via WhatsApp
                </a>
              )}
            </div>

            <div className="admin-partners-share-card__summary">
              <div>
                <span>Target Status</span>
                <strong>{STATUS_LABELS[status]}</strong>
              </div>
              <div>
                <span>Model</span>
                <strong>{partnershipType}</strong>
              </div>
              <div>
                <span>Commercial Terms</span>
                <strong>{commissionTerms.trim() || "Not specified yet"}</strong>
              </div>
            </div>
          </aside>
        </div>

        <section className="admin-partners-card admin-partners-roster" aria-label="Partner directory">
          <div className="admin-partners-card__head">
            <div>
              <h2>Partner Directory ({partners.length})</h2>
              <p>Review incoming partner applications and manually onboarded partners.</p>
            </div>
            <button
              type="button"
              className="admin-partners-btn admin-partners-btn--outline"
              onClick={fetchPartners}
              disabled={loadingList}
            >
              {loadingList ? "Refreshing..." : "Refresh Directory"}
            </button>
          </div>

          <div className="admin-partners-toolbar">
            <input
              type="search"
              aria-label="Search partners"
              placeholder="Search company, contact, email, or WhatsApp..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <select
              aria-label="Filter partners by status"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as PartnerStatus | "")}
            >
              <option value="">All statuses</option>
              {PARTNER_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {STATUS_LABELS[st]}
                </option>
              ))}
            </select>
            <select
              aria-label="Filter partners by partnership type"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as PartnershipType | "")}
            >
              <option value="">All partnership models</option>
              {PARTNERSHIP_TYPES.map((typeOpt) => (
                <option key={typeOpt} value={typeOpt}>
                  {typeOpt}
                </option>
              ))}
            </select>
          </div>

          {listError && (
            <div className="admin-partners-notice admin-partners-notice--error" role="alert">
              <span>{listError}</span>
            </div>
          )}

          {loadingList ? (
            <p className="admin-partners-empty">Loading partners...</p>
          ) : partners.length === 0 ? (
            <p className="admin-partners-empty">
              No partner records loaded yet. Submit the onboarding form above or apply via{" "}
              <Link to="/partners">/partners</Link>.
            </p>
          ) : (
            <div className="admin-partners-table-wrap">
              <table className="admin-partners-table">
                <thead>
                  <tr>
                    <th>Company &amp; Contact</th>
                    <th>Model &amp; Services</th>
                    <th>Commercial Terms</th>
                    <th>Status</th>
                    <th className="is-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {partners.map((partner) => {
                    const rowLink = buildPartnerWelcomeLink({
                      companyName: partner.companyName,
                      websiteUrl: partner.websiteUrl,
                      contactName: partner.contactName,
                      businessEmail: partner.businessEmail,
                      partnershipType: partner.partnershipType,
                      serviceInterests: partner.serviceInterests,
                      commissionTerms: partner.commissionTerms,
                    });
                    return (
                      <tr key={partner._id}>
                        <td>
                          <strong>{partner.companyName}</strong>
                          <div className="admin-partners-table__sub">
                            {partner.contactName} · {partner.role}
                          </div>
                          <div className="admin-partners-table__sub">
                            {partner.businessEmail} · {partner.whatsapp}
                          </div>
                        </td>
                        <td>
                          <span className="admin-partners-badge">{partner.partnershipType}</span>
                          <div className="admin-partners-table__sub">
                            {partner.serviceInterests?.join(", ") || "—"}
                          </div>
                        </td>
                        <td>{partner.commissionTerms || "—"}</td>
                        <td>
                          <select
                            aria-label={`Change status for ${partner.companyName}`}
                            className={`admin-partners-status is-${partner.status || "pending_review"}`}
                            value={partner.status || "pending_review"}
                            disabled={updatingId === partner._id}
                            onChange={(e) =>
                              handleQuickStatusChange(partner, e.target.value as PartnerStatus)
                            }
                          >
                            {PARTNER_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {STATUS_LABELS[st]}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="is-right">
                          <div className="admin-partners-table__actions">
                            <button
                              type="button"
                              onClick={() => handleLoadIntoForm(partner)}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleCopyText(rowLink, `row-${partner._id}`)}
                            >
                              {copiedKey === `row-${partner._id}` ? "Copied ✓" : "Copy Link"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
