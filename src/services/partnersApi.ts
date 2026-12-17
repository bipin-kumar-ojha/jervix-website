import { authorizedRequest } from "./leadsApi";

export const ADMIN_WHATSAPP_NUMBER = "919507693321";

export const PARTNERSHIP_TYPES = [
  "White-Label Delivery Partner",
  "Referral Partner",
  "Strategic Tech Partner",
] as const;

export type PartnershipType = (typeof PARTNERSHIP_TYPES)[number];

export const PARTNER_SERVICES = [
  "AI Development",
  "Web Applications",
  "Mobile Applications",
  "SaaS Development",
  "Custom Software",
  "Cloud & Enterprise",
] as const;

export type PartnerServiceInterest = (typeof PARTNER_SERVICES)[number];

export const PARTNER_STATUSES = ["pending_review", "approved", "active"] as const;
export type PartnerStatus = (typeof PARTNER_STATUSES)[number];

export interface PartnerPayload {
  companyName: string;
  websiteUrl: string;
  contactName: string;
  role: string;
  businessEmail: string;
  whatsapp: string;
  partnershipType: PartnershipType;
  serviceInterests: string[];
  notes?: string;
  ndaAccepted: boolean;
  status?: PartnerStatus;
  internalNotes?: string;
  commissionTerms?: string;
  source?: "public_partners_page" | "admin_onboarding";
}

export interface PartnerRecord extends PartnerPayload {
  _id: string;
  status: PartnerStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface PublicPartnerSubmitResult {
  partner: PartnerRecord | null;
  savedToDatabase: boolean;
  webhookDispatched: boolean;
  whatsappUrl: string;
  validationError?: string;
  errorMessage?: string;
}

const CANDIDATE_PREFIXES = ["/api/v1/partners", "/api/partners"];
let cachedPrefix: string | null = null;

function resolvePublicApiOrigin(): string {
  const configured =
    import.meta.env.VITE_API_URL ||
    (import.meta.env.VITE_API_BASE_URL
      ? `${String(import.meta.env.VITE_API_BASE_URL).replace(/\/+$/, "")}/api/v1`
      : "");

  if (configured && configured.trim().length > 0) {
    return configured.trim().replace(/\/+$/, "");
  }

  if (
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
  ) {
    return "http://localhost:4000/api/v1";
  }

  return "https://api.jervix.com/api/v1";
}

export function normalizeWebsiteUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function buildPartnerAdminWhatsAppUrl(payload: PartnerPayload): string {
  const lines = [
    "*New Partnership Application — Jervix Technologies*",
    `Company: ${payload.companyName}`,
    `Website: ${normalizeWebsiteUrl(payload.websiteUrl)}`,
    `Contact: ${payload.contactName} (${payload.role})`,
    `Business Email: ${payload.businessEmail}`,
    `WhatsApp: ${payload.whatsapp}`,
    `Partnership Model: ${payload.partnershipType}`,
    `Service Focus: ${payload.serviceInterests.join(", ")}`,
    `NDA Consent: ${payload.ndaAccepted ? "Accepted" : "Pending"}`,
    `Status: ${payload.status || "pending_review"}`,
    payload.notes ? `Notes: ${payload.notes}` : "",
  ].filter(Boolean);

  return `https://wa.me/${ADMIN_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildPartnerWelcomeLink(partner: {
  companyName: string;
  contactName: string;
  businessEmail: string;
  partnershipType: string;
  serviceInterests?: string[];
  websiteUrl?: string;
  commissionTerms?: string;
}): string {
  const baseUrl =
    typeof window !== "undefined" && window.location.origin
      ? window.location.origin
      : "https://www.jervix.com";

  const params = new URLSearchParams();
  if (partner.companyName) params.set("company", partner.companyName);
  if (partner.websiteUrl) params.set("website", partner.websiteUrl);
  if (partner.contactName) params.set("contact", partner.contactName);
  if (partner.businessEmail) params.set("email", partner.businessEmail);
  if (partner.partnershipType) params.set("type", partner.partnershipType);
  if (partner.serviceInterests?.length) {
    params.set("services", partner.serviceInterests.join(","));
  }
  if (partner.commissionTerms) {
    params.set("terms", partner.commissionTerms);
  }
  params.set("welcome", "1");

  return `${baseUrl}/partners?${params.toString()}`;
}

export function buildPartnerWelcomeMailtoUrl(
  partner: {
    companyName: string;
    contactName: string;
    businessEmail: string;
    partnershipType: string;
    serviceInterests?: string[];
    commissionTerms?: string;
    status?: PartnerStatus;
  },
  welcomeLink: string
): string {
  const subject = `Welcome to the Jervix Technologies Partner Network — ${partner.companyName}`;
  const body = [
    `Hi ${partner.contactName},`,
    "",
    `Welcome to the Jervix Technologies Partner Program! Your ${partner.partnershipType} profile for ${partner.companyName} is configured with status "${(partner.status || "approved").replace(/_/g, " ")}".`,
    "",
    partner.serviceInterests?.length
      ? `Approved Engineering Tracks: ${partner.serviceInterests.join(", ")}`
      : "",
    partner.commissionTerms ? `Commercial / Commission Terms: ${partner.commissionTerms}` : "",
    "",
    "You can review or complete your partner onboarding record using your dedicated onboarding link:",
    welcomeLink,
    "",
    "If you have a pilot requirement ready to scope, reply to this email or reach our partner desk on WhatsApp at +91-9507693321.",
    "",
    "Best regards,",
    "Partnerships Desk · Jervix Technologies",
    "https://www.jervix.com",
  ]
    .filter((line, idx, arr) => !(line === "" && arr[idx - 1] === ""))
    .join("\n");

  const recipient = encodeURIComponent(partner.businessEmail.trim());
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

async function dispatchOptionalWebhook(payload: PartnerPayload): Promise<boolean> {
  const webhookUrl = (import.meta.env.VITE_PARTNER_WEBHOOK_URL || "").trim();
  if (!webhookUrl) return false;

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event: "partner.registered",
        notifyWhatsApp: `+${ADMIN_WHATSAPP_NUMBER}`,
        payload,
        submittedAt: new Date().toISOString(),
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function submitPublicPartnerRegistration(
  payload: PartnerPayload
): Promise<PublicPartnerSubmitResult> {
  const normalizedPayload: PartnerPayload = {
    ...payload,
    websiteUrl: normalizeWebsiteUrl(payload.websiteUrl),
    status: "pending_review",
    source: "public_partners_page",
  };

  const whatsappUrl = buildPartnerAdminWhatsAppUrl(normalizedPayload);
  const apiBase = resolvePublicApiOrigin();
  const rootBase = apiBase.replace(/\/api\/v1$/, "");
  const endpoints = [`${apiBase}/partners`, `${rootBase}/api/partners`];

  let savedToDatabase = false;
  let partner: PartnerRecord | null = null;
  let validationError: string | undefined;
  let errorMessage: string | undefined;

  for (const endpoint of endpoints) {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 5000);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(normalizedPayload),
        signal: controller.signal,
      });

      const body = (await response.json().catch(() => null)) as
        | {
            data?: PartnerRecord;
            partner?: PartnerRecord;
            message?: string;
            errors?: Array<{ msg?: string }>;
          }
        | null;

      if (response.ok) {
        savedToDatabase = true;
        partner = body?.data || body?.partner || null;
        break;
      }

      if (response.status === 404 || response.status === 405) {
        errorMessage = body?.message || `Endpoint ${endpoint} unavailable`;
        continue;
      }

      const firstValidationMsg = Array.isArray(body?.errors) ? body?.errors[0]?.msg : undefined;
      const resolvedMsg =
        firstValidationMsg || body?.message || `Server returned ${response.status}`;

      if (response.status === 400 || response.status === 422) {
        validationError = resolvedMsg;
      }
      errorMessage = resolvedMsg;
      break;
    } catch (err) {
      errorMessage = err instanceof Error ? err.message : "Network error";
    } finally {
      window.clearTimeout(timeoutId);
    }
  }

  if (validationError) {
    return {
      partner: null,
      savedToDatabase: false,
      webhookDispatched: false,
      whatsappUrl,
      validationError,
      errorMessage: validationError,
    };
  }

  const webhookDispatched = await dispatchOptionalWebhook(normalizedPayload);

  return {
    partner,
    savedToDatabase,
    webhookDispatched,
    whatsappUrl,
    errorMessage,
  };
}

export interface PartnerListFilters {
  status?: PartnerStatus | "";
  partnershipType?: PartnershipType | "";
  search?: string;
}

export async function getPartnersList(
  filters: PartnerListFilters = {}
): Promise<PartnerRecord[]> {
  const query = new URLSearchParams();
  if (filters.status) query.set("status", filters.status);
  if (filters.partnershipType) query.set("partnershipType", filters.partnershipType);
  if (filters.search && filters.search.trim()) query.set("search", filters.search.trim());
  const qs = query.toString() ? `?${query.toString()}` : "";

  const prefixes = cachedPrefix
    ? [cachedPrefix, ...CANDIDATE_PREFIXES.filter((p) => p !== cachedPrefix)]
    : CANDIDATE_PREFIXES;

  let lastError = "Unable to load partners list from https://api.jervix.com.";

  for (const prefix of prefixes) {
    const allRes = await authorizedRequest(`${prefix}/all${qs}`);
    const res =
      allRes.status === 404 || allRes.status === 405
        ? await authorizedRequest(`${prefix}${qs}`)
        : allRes;

    if (res.ok) {
      cachedPrefix = prefix;
      const payload = res.data;
      const nested =
        payload.data && !Array.isArray(payload.data) && typeof payload.data === "object"
          ? (payload.data as Record<string, unknown>)
          : null;
      const candidate =
        (Array.isArray(payload.data) && payload.data) ||
        (Array.isArray(payload.partners) && payload.partners) ||
        (Array.isArray(payload.items) && payload.items) ||
        (Array.isArray(nested?.partners) && nested.partners) ||
        (Array.isArray(nested?.data) && nested.data) ||
        [];
      return candidate as PartnerRecord[];
    }
    if (res.status === 404 || res.status === 405) {
      lastError = res.errorMessage || `Endpoint ${prefix} returned ${res.status}`;
      continue;
    }
    throw new Error(res.errorMessage || "Failed to load partners.");
  }

  throw new Error(lastError);
}

export async function createAdminPartner(payload: PartnerPayload): Promise<PartnerRecord> {
  const normalizedPayload: PartnerPayload = {
    ...payload,
    websiteUrl: normalizeWebsiteUrl(payload.websiteUrl),
    source: "admin_onboarding",
  };

  const prefixes = cachedPrefix
    ? [cachedPrefix, ...CANDIDATE_PREFIXES.filter((p) => p !== cachedPrefix)]
    : CANDIDATE_PREFIXES;

  let lastError = "Unable to save partner onboarding record.";

  for (const prefix of prefixes) {
    const res = await authorizedRequest(`${prefix}/admin`, {
      method: "POST",
      body: JSON.stringify(normalizedPayload),
    });

    if (res.ok) {
      cachedPrefix = prefix;
      return (res.data.data || res.data.partner || res.data) as PartnerRecord;
    }

    if (res.status === 404 || res.status === 405) {
      // Fallback to root POST if dedicated /admin endpoint isn't split
      const rootRes = await authorizedRequest(prefix, {
        method: "POST",
        body: JSON.stringify(normalizedPayload),
      });
      if (rootRes.ok) {
        cachedPrefix = prefix;
        return (rootRes.data.data || rootRes.data.partner || rootRes.data) as PartnerRecord;
      }
      if (rootRes.status === 404 || rootRes.status === 405) {
        lastError = rootRes.errorMessage || `Endpoint ${prefix} returned ${rootRes.status}`;
        continue;
      }
      throw new Error(rootRes.errorMessage || "Failed to onboard partner.");
    }

    throw new Error(res.errorMessage || "Failed to onboard partner.");
  }

  throw new Error(lastError);
}

export async function updateAdminPartner(
  id: string,
  updates: Partial<PartnerPayload>
): Promise<PartnerRecord> {
  const normalizedUpdates: Partial<PartnerPayload> = {
    ...updates,
    ...(updates.websiteUrl !== undefined
      ? { websiteUrl: normalizeWebsiteUrl(updates.websiteUrl) }
      : {}),
  };

  const prefixes = cachedPrefix
    ? [cachedPrefix, ...CANDIDATE_PREFIXES.filter((p) => p !== cachedPrefix)]
    : CANDIDATE_PREFIXES;

  let lastError = "Unable to update partner record.";

  for (const prefix of prefixes) {
    const res = await authorizedRequest(`${prefix}/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify(normalizedUpdates),
    });

    if (res.ok) {
      cachedPrefix = prefix;
      return (res.data.data || res.data.partner || res.data) as PartnerRecord;
    }

    if (res.status === 404 || res.status === 405) {
      lastError = res.errorMessage || `Endpoint ${prefix}/${id} returned ${res.status}`;
      continue;
    }

    throw new Error(res.errorMessage || "Failed to update partner.");
  }

  throw new Error(lastError);
}
