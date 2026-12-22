export const DEMO_WHATSAPP_NUMBER = "919507693321";

export type UtmTrackingParams = {
  source: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
};

export type DemoPreviewPayload = {
  founderName: string;
  companyName: string;
  businessInfo: string;
  whatsapp: string;
  source: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
};

export type DemoPreviewSubmitResult = {
  savedToDatabase: boolean;
  whatsappUrl: string;
  errorMessage?: string;
};

export function resolveDemoApiBaseUrl(): string {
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

export function extractUtmTracking(
  search: string,
  pathname: string,
  overrideSource?: string
): UtmTrackingParams {
  const params = new URLSearchParams(search || "");
  const utmSource = (params.get("utm_source") || "").trim();
  const utmMedium = (params.get("utm_medium") || "").trim();
  const utmCampaign = (params.get("utm_campaign") || "").trim();

  let source = overrideSource?.trim() || "";
  if (!source) {
    if (utmSource.toLowerCase() === "visiting_card") {
      source = "visiting_card";
    } else if (utmSource) {
      source = utmSource.toLowerCase();
    } else if (pathname === "/connect") {
      source = "connect_page";
    } else {
      source = "home_page";
    }
  }

  return {
    source,
    utmSource,
    utmMedium,
    utmCampaign,
  };
}

export function buildDemoPreviewWhatsAppUrl(payload: DemoPreviewPayload): string {
  const lines = [
    "Hi Jervix Technologies, I would like to book a Free Business Homepage (₹0 upfront).",
    `Founder Name: ${payload.founderName}`,
    `Company / Startup: ${payload.companyName}`,
    `Business / Current Link: ${payload.businessInfo}`,
    `WhatsApp: ${payload.whatsapp}`,
    `Source: ${payload.source}`,
    payload.utmSource ? `UTM Source: ${payload.utmSource}` : "",
    payload.utmMedium ? `UTM Medium: ${payload.utmMedium}` : "",
    payload.utmCampaign ? `UTM Campaign: ${payload.utmCampaign}` : "",
  ].filter(Boolean);

  return `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export async function submitDemoPreviewRequest(
  payload: DemoPreviewPayload
): Promise<DemoPreviewSubmitResult> {
  const whatsappUrl = buildDemoPreviewWhatsAppUrl(payload);
  const endpoint = `${resolveDemoApiBaseUrl()}/demo-requests`;

  let savedToDatabase = false;
  let errorMessage: string | undefined;

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (response.ok) {
      savedToDatabase = true;
    } else {
      const body = (await response.json().catch(() => null)) as { message?: string } | null;
      errorMessage = body?.message || `Server returned ${response.status}`;
    }
  } catch (err) {
    errorMessage = err instanceof Error ? err.message : "Network error";
  } finally {
    window.clearTimeout(timeoutId);
  }

  return {
    savedToDatabase,
    whatsappUrl,
    errorMessage,
  };
}
