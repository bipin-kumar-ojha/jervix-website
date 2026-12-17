import { useEffect, useRef, useState } from "react";
import type { FormEvent, MouseEvent as ReactMouseEvent } from "react";
import { useLocation } from "react-router-dom";
import { useDemoPreview } from "../../context/DemoPreviewContext";
import { submitDemoPreviewRequest } from "../../services/demoPreviewApi";
import "./DemoPreviewModal.scss";

export default function DemoPreviewModal() {
  const { pathname } = useLocation();
  const { isOpen, openModal, closeModal, utm } = useDemoPreview();
  const isAdminRoute =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/admin");
  const [founderName, setFounderName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [businessInfo, setBusinessInfo] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorText, setErrorText] = useState("");
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<string | null>(null);
  const [savedConfirmed, setSavedConfirmed] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isSubmitting) {
        closeModal();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const focusTimer = window.setTimeout(() => dialogRef.current?.focus(), 20);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [isOpen, isSubmitting, closeModal]);

  const handleOverlayClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget && !isSubmitting) {
      closeModal();
    }
  };

  const handleClose = () => {
    if (isSubmitting) {
      return;
    }
    setErrorText("");
    closeModal();
  };

  const handleReset = () => {
    setSubmittedWhatsAppUrl(null);
    setSavedConfirmed(false);
    setErrorText("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const cleanFounder = founderName.trim();
    const cleanCompany = companyName.trim();
    const cleanBusiness = businessInfo.trim();
    const cleanWhatsapp = whatsapp.trim();

    if (!cleanFounder || !cleanCompany || !cleanBusiness || !cleanWhatsapp) {
      setErrorText(
        "Please complete your name, company name, WhatsApp number, and a brief business note."
      );
      return;
    }

    setErrorText("");
    setIsSubmitting(true);

    try {
      const result = await submitDemoPreviewRequest({
        founderName: cleanFounder,
        companyName: cleanCompany,
        businessInfo: cleanBusiness,
        whatsapp: cleanWhatsapp,
        source: utm.source,
        utmSource: utm.utmSource,
        utmMedium: utm.utmMedium,
        utmCampaign: utm.utmCampaign,
      });

      setSubmittedWhatsAppUrl(result.whatsappUrl);
      setSavedConfirmed(result.savedToDatabase);

      window.open(result.whatsappUrl, "_blank", "noopener,noreferrer");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {!isOpen && !isAdminRoute && (
        <button
          type="button"
          className="demo-preview-fab"
          onClick={() => {
            handleReset();
            openModal();
          }}
          aria-label="Book Free Homepage"
        >
          <span className="demo-preview-fab__dot" aria-hidden="true" />
          <span>Book Free Homepage</span>
        </button>
      )}

      {isOpen && (
        <div
          className="demo-preview-overlay"
          role="presentation"
          onClick={handleOverlayClick}
        >
          <div
            ref={dialogRef}
            className="demo-preview-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-preview-title"
            tabIndex={-1}
          >
            <button
              type="button"
              className="demo-preview-modal__close"
              onClick={handleClose}
              aria-label="Close popup"
            >
              ✕
            </button>

            <div className="demo-preview-modal__shell">
              <aside className="demo-preview-modal__aside">
                <span className="demo-preview-modal__pill">
                  <span className="demo-preview-modal__pill-dot" aria-hidden="true" />
                  ₹0 Upfront Offer
                </span>

                <h2 id="demo-preview-title">
                  Book Your Free Business <span>Homepage</span>
                </h2>

                <p>
                  Get a custom, mobile-ready homepage crafted for your brand by{" "}
                  <strong>Jervix Technologies</strong> in <strong>24 hours</strong>.
                </p>

                <ul className="demo-preview-modal__highlights" aria-label="Offer highlights">
                  <li>
                    <strong>24 Hours</strong>
                    <span>Fast custom homepage delivery</span>
                  </li>
                  <li>
                    <strong>₹0 Cost</strong>
                    <span>Zero upfront payment or lock-in</span>
                  </li>
                  <li>
                    <strong>Tailored UX</strong>
                    <span>Aligned to your business &amp; audience</span>
                  </li>
                </ul>
              </aside>

              <div className="demo-preview-modal__body">
                {submittedWhatsAppUrl ? (
                  <div className="demo-preview-modal__success" role="status">
                    <span className="demo-preview-modal__success-badge">
                      ✓ Booking Confirmed
                    </span>
                    <h3>Your request is ready on WhatsApp</h3>
                    <p>
                      {savedConfirmed
                        ? "Your details are saved and prefilled in WhatsApp for our engineering team."
                        : "Your brief is ready in WhatsApp so you can confirm details with the Jervix Technologies team."}
                    </p>

                    <div className="demo-preview-modal__success-actions">
                      <a
                        href={submittedWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="demo-preview-btn demo-preview-btn--whatsapp"
                      >
                        Continue on WhatsApp
                      </a>
                      <button
                        type="button"
                        className="demo-preview-btn demo-preview-btn--ghost"
                        onClick={handleClose}
                      >
                        Done
                      </button>
                    </div>

                    <button
                      type="button"
                      className="demo-preview-modal__reset-link"
                      onClick={handleReset}
                    >
                      Submit another request
                    </button>
                  </div>
                ) : (
                  <form className="demo-preview-form" onSubmit={handleSubmit} noValidate>
                    <div className="demo-preview-form__head">
                      <h3>Share your business details</h3>
                      <p>No payment required. We deliver your homepage within 24 hours.</p>
                    </div>

                    <div className="demo-preview-form__row">
                      <div className="demo-preview-form__field">
                        <label htmlFor="dp-founder">
                          Your Name <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="dp-founder"
                          name="founderName"
                          type="text"
                          required
                          placeholder="e.g. Rohan Verma"
                          value={founderName}
                          onChange={(e) => setFounderName(e.target.value)}
                        />
                      </div>

                      <div className="demo-preview-form__field">
                        <label htmlFor="dp-company">
                          Company / Startup <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="dp-company"
                          name="companyName"
                          type="text"
                          required
                          placeholder="e.g. FinScale Labs"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="demo-preview-form__field">
                      <label htmlFor="dp-whatsapp">
                        WhatsApp Number <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="dp-whatsapp"
                        name="whatsapp"
                        type="tel"
                        required
                        placeholder="e.g. +91 98XXXXXXXX"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                      />
                    </div>

                    <div className="demo-preview-form__field">
                      <label htmlFor="dp-business">
                        Business Overview or Website Link <span aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="dp-business"
                        name="businessInfo"
                        rows={3}
                        required
                        placeholder="Briefly describe your business or share your current website URL..."
                        value={businessInfo}
                        onChange={(e) => setBusinessInfo(e.target.value)}
                      />
                    </div>

                    {errorText && (
                      <p className="demo-preview-form__error" role="alert">
                        {errorText}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="demo-preview-btn demo-preview-btn--primary"
                      disabled={isSubmitting}
                    >
                      {isSubmitting
                        ? "Submitting Request..."
                        : "Book Free Homepage →"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
