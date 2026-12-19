import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
  applyPreviewMergeTags,
  saveTemplate,
} from "../../services/emailCampaignApi";
import "./AdminEmailCampaignsPage.scss";

const MERGE_TAGS = ["{{name}}", "{{business_name}}"] as const;

const STARTER_HTML_SHELL = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0;padding:0;background-color:#f6f7f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#0a2540;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f6f7f9;padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e5e7eb;">
          <tr>
            <td style="height:4px;background-color:#0a2540;font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <tr>
            <td style="padding:22px 30px 16px;">
              <img src="https://www.jervix.com/assets/logo.png" alt="Jervix Technologies" height="24" style="display:block;height:24px;width:auto;border:0;" />
            </td>
          </tr>
          <tr>
            <td style="padding:0 30px 20px;">
              <img src="https://www.jervix.com/assets/jervix-homepage-edition.jpg" alt="Single-page homepage presentation by Jervix Technologies" width="540" style="display:block;width:100%;max-width:540px;height:auto;border-radius:10px;border:1px solid #e2e8f0;" />
            </td>
          </tr>
          <tr>
            <td style="padding:0 30px 28px;font-size:15px;line-height:1.68;color:#334155;">
              <h1 style="margin:0 0 14px;font-size:21px;line-height:1.3;font-weight:700;color:#0a2540;">
                A tailored single-page homepage draft for {{business_name}}
              </h1>
              <p style="margin:0 0 14px;">Hi {{name}},</p>
              <p style="margin:0 0 18px;">
                Our engineering team at <strong>Jervix Technologies</strong> has reserved year-end studio slots through <strong>December 31, 2026</strong> to design a complete single-page business website homepage for <strong>{{business_name}}</strong> with zero upfront design fee.
              </p>
              <p style="margin:20px 0;">
                <a href="https://www.jervix.com/connect"
                   style="display:inline-block;padding:12px 22px;background:#0a2540;color:#ffffff;text-decoration:none;border-radius:8px;font-size:14px;font-weight:600;">
                  Share Your Brief for {{business_name}} &rarr;
                </a>
              </p>
              <p style="margin:0;font-size:13px;color:#64748b;">
                Warm regards,<br/>
                <strong>Jervix Technologies</strong> · info@jervix.com
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

export default function AdminCreateTemplatePage() {
  const navigate = useNavigate();
  const [session, setSession] = useState<AdminSession | null>(() => getAdminSession());

  const [templateName, setTemplateName] = useState("");
  const [subject, setSubject] = useState("");
  const [htmlContent, setHtmlContent] = useState("");
  const [previewViewport, setPreviewViewport] = useState<"desktop" | "mobile">("desktop");

  const [savingMode, setSavingMode] = useState<"stay" | "use" | null>(null);
  const [savedBanner, setSavedBanner] = useState<{ id: string; name: string } | null>(null);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  const subjectInputRef = useRef<HTMLInputElement>(null);
  const htmlTextareaRef = useRef<HTMLTextAreaElement>(null);
  const activeEditorRef = useRef<"subject" | "html">("html");
  const htmlFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const syncSession = () => setSession(getAdminSession());
    window.addEventListener(AUTH_CHANGE_EVENT, syncSession);
    window.addEventListener("storage", syncSession);
    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, syncSession);
      window.removeEventListener("storage", syncSession);
    };
  }, []);

  const previewSample = useMemo(
    () => ({ name: "Rohan Verma", businessName: "FinScale Labs" }),
    []
  );

  const renderedPreviewSubject = useMemo(
    () => applyPreviewMergeTags(subject || "(No subject entered yet)", previewSample),
    [previewSample, subject]
  );

  const renderedPreviewHtml = useMemo(
    () => applyPreviewMergeTags(htmlContent, previewSample),
    [htmlContent, previewSample]
  );

  const handleInsertMergeTag = useCallback(
    (tag: string) => {
      const target = activeEditorRef.current;
      const input = target === "subject" ? subjectInputRef.current : htmlTextareaRef.current;
      const currentValue = target === "subject" ? subject : htmlContent;
      const setter = target === "subject" ? setSubject : setHtmlContent;

      if (!input) {
        setter(`${currentValue}${tag}`);
        return;
      }

      const start = input.selectionStart ?? currentValue.length;
      const end = input.selectionEnd ?? currentValue.length;
      const nextValue = `${currentValue.slice(0, start)}${tag}${currentValue.slice(end)}`;
      setter(nextValue);

      window.requestAnimationFrame(() => {
        input.focus();
        const caretPos = start + tag.length;
        input.setSelectionRange(caretPos, caretPos);
      });
    },
    [htmlContent, subject]
  );

  if (!session || session.user.email !== ALLOWED_ADMIN_EMAIL) {
    return <Navigate to="/login" replace />;
  }

  const handleHtmlFileUpload = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === "string" ? reader.result : "";
      setHtmlContent(content);
      if (!templateName.trim()) {
        setTemplateName(file.name.replace(/\.(html|htm|txt)$/i, ""));
      }
      setErrorBanner(null);
    };
    reader.readAsText(file);
  };

  const handleSave = async (mode: "stay" | "use") => {
    if (!templateName.trim()) {
      setErrorBanner("Please enter a Template Name before saving.");
      return;
    }
    if (!subject.trim()) {
      setErrorBanner("Please enter a Default Subject Line before saving.");
      return;
    }
    if (!htmlContent.trim()) {
      setErrorBanner("Please paste or write your HTML template code before saving.");
      return;
    }

    setErrorBanner(null);
    setSavingMode(mode);
    try {
      const saved = await saveTemplate({
        name: templateName.trim(),
        subject: subject.trim(),
        htmlContent,
      });

      if (mode === "use") {
        navigate(`/admin/email-campaigns?templateId=${encodeURIComponent(saved.id)}`);
        return;
      }

      setSavedBanner({ id: saved.id, name: saved.name });
    } catch (err) {
      if (!getAdminSession()) {
        navigate("/login", { replace: true });
        return;
      }
      setErrorBanner(err instanceof Error ? err.message : "Could not save template.");
    } finally {
      setSavingMode(null);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void handleSave("stay");
  };

  const handleResetForm = () => {
    setTemplateName("");
    setSubject("");
    setHtmlContent("");
    setSavedBanner(null);
    setErrorBanner(null);
  };

  const handleLogout = async () => {
    await logoutAdmin();
    navigate("/login", { replace: true });
  };

  return (
    <main className="ec-page">
      <SeoHead
        title="Create Email Template | Jervix Technologies"
        description="Author and preview new reusable HTML promotional email templates for Jervix Technologies."
        canonicalUrl={`${siteUrl}/admin/email-templates/new`}
        ogImage={`${siteUrl}/assets/logo.png`}
        robots="noindex, nofollow"
      />

      <section className="ec-hero">
        <div className="ec-shell">
          <div className="ec-hero__top">
            <div className="ec-hero__copy">
              <span className="ec-hero__pill">
                <span className="ec-hero__dot" aria-hidden="true" />
                Template Studio · Admin Console
              </span>
              <h1>
                Create New <span>Email Template</span>
              </h1>
              <p>
                Add custom HTML email template code, personalize with merge tags, inspect Desktop &amp; Mobile rendering live, and save directly into your campaign library.
              </p>
            </div>

            <div className="ec-hero__actions">
              <Link to="/admin/email-campaigns" className="ec-hero-btn ec-hero-btn--ghost">
                ← Email Campaigns
              </Link>
              <Link to="/dashboard" className="ec-hero-btn ec-hero-btn--ghost">
                Leads Dashboard
              </Link>
              <button type="button" className="ec-hero-btn ec-hero-btn--primary" onClick={handleLogout}>
                Log out
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="ec-shell ec-body">
        {savedBanner && (
          <div className="ec-banner ec-banner--success" role="status">
            <span>
              Template <strong>&ldquo;{savedBanner.name}&rdquo;</strong> saved cleanly!{" "}
              <Link
                to={`/admin/email-campaigns?templateId=${encodeURIComponent(savedBanner.id)}`}
                className="ec-banner__link"
              >
                Open in Campaign Composer →
              </Link>{" "}
              or{" "}
              <Link to="/admin/email-campaigns?tab=templates" className="ec-banner__link">
                View Saved Templates
              </Link>
            </span>
            <button type="button" onClick={handleResetForm} className="ec-banner__action">
              + Create Another
            </button>
          </div>
        )}

        {errorBanner && (
          <div className="ec-banner ec-banner--error" role="alert">
            <span>{errorBanner}</span>
            <button type="button" onClick={() => setErrorBanner(null)} aria-label="Dismiss error">
              ✕
            </button>
          </div>
        )}

        <form className="ec-card" onSubmit={handleSubmit} noValidate>
          <div className="ec-card__head">
            <div>
              <span className="ec-step-kicker">HTML Template Builder</span>
              <h2>Template Details &amp; Code Editor</h2>
            </div>

            <div className="ec-template-tools">
              <input
                ref={htmlFileInputRef}
                type="file"
                accept=".html,.htm,.txt"
                className="ec-sr-only"
                onChange={(e) => handleHtmlFileUpload(e.target.files?.[0])}
              />
              <button
                type="button"
                className="ec-btn ec-btn--ghost ec-btn--sm"
                onClick={() => htmlFileInputRef.current?.click()}
              >
                Upload .html File
              </button>
              <button
                type="button"
                className="ec-btn ec-btn--ghost ec-btn--sm"
                onClick={() => setHtmlContent(STARTER_HTML_SHELL)}
              >
                Load Starter HTML Shell
              </button>
              {htmlContent && (
                <button
                  type="button"
                  className="ec-btn ec-btn--ghost ec-btn--sm"
                  onClick={() => setHtmlContent("")}
                >
                  Clear Code
                </button>
              )}
            </div>
          </div>

          <div className="ec-meta-grid ec-meta-grid--two">
            <label className="ec-field">
              <span>Template Name *</span>
              <input
                type="text"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                placeholder="e.g., Q1 2027 SaaS Audit Offer"
                required
              />
            </label>

            <label className="ec-field">
              <span>Default Subject Line *</span>
              <input
                ref={subjectInputRef}
                type="text"
                value={subject}
                onFocus={() => {
                  activeEditorRef.current = "subject";
                }}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g., {{name}}, unlock a free architecture review for {{business_name}}"
                required
              />
            </label>
          </div>

          <div className="ec-merge-bar">
            <div className="ec-merge-bar__chips">
              <span className="ec-merge-bar__label">Merge Tags:</span>
              {MERGE_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className="ec-merge-chip"
                  onClick={() => handleInsertMergeTag(tag)}
                >
                  + {tag}
                </button>
              ))}
            </div>
            <span className="ec-muted-note">
              Click a tag to insert at cursor in Subject Line or HTML Editor
            </span>
          </div>

          <div className="ec-split-editor">
            <div className="ec-editor-pane">
              <div className="ec-pane-header">
                <strong>HTML Template Code *</strong>
                <span>{htmlContent.length.toLocaleString()} chars</span>
              </div>
              <textarea
                ref={htmlTextareaRef}
                className="ec-html-textarea"
                value={htmlContent}
                onFocus={() => {
                  activeEditorRef.current = "html";
                }}
                onChange={(e) => setHtmlContent(e.target.value)}
                placeholder={
                  "Paste or write your complete HTML email template code here...\n\nExample:\n<!DOCTYPE html>\n<html>\n  <body>\n    <h1>Hello {{name}} from {{business_name}}</h1>\n  </body>\n</html>"
                }
                spellCheck={false}
                aria-label="HTML Template Code Editor"
                required
              />
            </div>

            <div className="ec-preview-pane">
              <div className="ec-pane-header">
                <div>
                  <strong>Live HTML Preview</strong>
                  <small>
                    Sample: {previewSample.name} · {previewSample.businessName}
                  </small>
                </div>
                <div className="ec-viewport-toggle" role="group" aria-label="Preview width">
                  <button
                    type="button"
                    className={previewViewport === "desktop" ? "is-active" : ""}
                    onClick={() => setPreviewViewport("desktop")}
                  >
                    Desktop
                  </button>
                  <button
                    type="button"
                    className={previewViewport === "mobile" ? "is-active" : ""}
                    onClick={() => setPreviewViewport("mobile")}
                  >
                    Mobile
                  </button>
                </div>
              </div>

              <div className="ec-envelope-strip">
                <div>
                  <span>From:</span> <strong>Jervix Technologies &lt;info@jervix.com&gt;</strong>
                </div>
                <div>
                  <span>Subject:</span> <strong>{renderedPreviewSubject}</strong>
                </div>
              </div>

              <div className={`ec-preview-stage ec-preview-stage--${previewViewport}`}>
                {htmlContent.trim() ? (
                  <iframe
                    sandbox=""
                    title="New Template Live HTML Preview"
                    srcDoc={renderedPreviewHtml}
                  />
                ) : (
                  <div className="ec-preview-empty">
                    <strong>Live preview waiting for HTML code</strong>
                    <p>
                      Paste your custom HTML on the left or click{" "}
                      <em>Load Starter HTML Shell</em> above to see Desktop and Mobile rendering instantly.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="ec-action-bar">
            <div className="ec-action-bar__summary">
              <span>Target Library:</span>
              <strong>Saved Templates</strong>
              <span>·</span>
              <span>Synced via campaign template service</span>
            </div>

            <div className="ec-action-bar__buttons">
              <Link to="/admin/email-campaigns?tab=templates" className="ec-btn ec-btn--ghost">
                Cancel
              </Link>
              <button
                type="button"
                className="ec-btn ec-btn--secondary"
                disabled={savingMode !== null}
                onClick={() => void handleSave("use")}
              >
                {savingMode === "use" ? "Saving..." : "Save & Use in Campaign"}
              </button>
              <button
                type="submit"
                className="ec-btn ec-btn--primary"
                disabled={savingMode !== null}
              >
                {savingMode === "stay" ? "Saving..." : "Save New Template"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
