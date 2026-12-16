import { authorizedRequest } from "./leadsApi";

export const DEMO_REQUEST_STATUSES = [
  "pending",
  "in_progress",
  "preview_live",
  "converted",
  "closed",
] as const;

export type DemoRequestStatus = (typeof DEMO_REQUEST_STATUSES)[number];

export interface DemoRequestRecord {
  _id: string;
  founderName: string;
  companyName: string;
  businessInfo: string;
  whatsapp: string;
  source?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  status: DemoRequestStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface DemoRequestPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface DemoRequestListResult {
  demoRequests: DemoRequestRecord[];
  pagination: DemoRequestPagination;
  endpointUsed: string;
}

const CANDIDATE_PREFIXES = ["/api/v1/demo-requests", "/api/demo-requests"];
let cachedPrefix: string | null = null;

function isDemoRequestRecord(value: unknown): value is DemoRequestRecord {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }
  const obj = value as Record<string, unknown>;
  return (
    typeof obj._id === "string" ||
    typeof obj.founderName === "string" ||
    typeof obj.companyName === "string"
  );
}

function buildQueryString(params: {
  status?: DemoRequestStatus | "";
  source?: string;
  search?: string;
  page?: number;
  limit?: number;
}): string {
  const query = new URLSearchParams();
  if (params.status) {
    query.set("status", params.status);
  }
  if (params.source && params.source.trim()) {
    query.set("source", params.source.trim());
  }
  if (params.search && params.search.trim()) {
    query.set("search", params.search.trim());
  }
  if (params.page && params.page > 0) {
    query.set("page", String(params.page));
  }
  if (params.limit && params.limit > 0) {
    query.set("limit", String(params.limit));
  }
  const qs = query.toString();
  return qs ? `?${qs}` : "";
}

function parseListPayload(
  payload: Record<string, unknown>,
  fallbackPage: number,
  fallbackLimit: number
): { list: DemoRequestRecord[]; pagination: DemoRequestPagination } {
  const nested =
    payload.data && !Array.isArray(payload.data) && typeof payload.data === "object"
      ? (payload.data as Record<string, unknown>)
      : null;

  const listCandidate =
    (Array.isArray(payload.data) && payload.data) ||
    (Array.isArray(payload.demoRequests) && payload.demoRequests) ||
    (Array.isArray(payload.items) && payload.items) ||
    (Array.isArray(nested?.demoRequests) && nested.demoRequests) ||
    (Array.isArray(nested?.items) && nested.items) ||
    (Array.isArray(nested?.data) && nested.data) ||
    [];

  const list = listCandidate.filter(isDemoRequestRecord);

  const rawPagination =
    (payload.pagination && typeof payload.pagination === "object"
      ? (payload.pagination as Record<string, unknown>)
      : null) ||
    (nested?.pagination && typeof nested.pagination === "object"
      ? (nested.pagination as Record<string, unknown>)
      : null);

  const page = Number(rawPagination?.page ?? payload.page ?? fallbackPage);
  const limit = Number(rawPagination?.limit ?? payload.limit ?? fallbackLimit);
  const total = Number(rawPagination?.total ?? payload.total ?? list.length);
  const totalPages = Math.max(
    1,
    Number(
      rawPagination?.pages ??
        rawPagination?.totalPages ??
        payload.pages ??
        payload.totalPages ??
        Math.ceil(total / Math.max(1, limit))
    )
  );

  return {
    list,
    pagination: { page, limit, total, totalPages },
  };
}

export async function getDemoRequests(params: {
  status?: DemoRequestStatus | "";
  source?: string;
  search?: string;
  page?: number;
  limit?: number;
}): Promise<DemoRequestListResult> {
  const qs = buildQueryString(params);
  const orderedPrefixes = cachedPrefix
    ? [cachedPrefix, ...CANDIDATE_PREFIXES.filter((p) => p !== cachedPrefix)]
    : CANDIDATE_PREFIXES;

  let lastError = "Unable to load website demo requests from https://api.jervix.com.";

  for (const prefix of orderedPrefixes) {
    const res = await authorizedRequest(`${prefix}${qs}`);
    if (res.ok) {
      cachedPrefix = prefix;
      const parsed = parseListPayload(res.data, params.page || 1, params.limit || 20);
      return {
        demoRequests: parsed.list,
        pagination: parsed.pagination,
        endpointUsed: prefix,
      };
    }

    if (res.status === 404 || res.status === 405) {
      lastError = res.errorMessage || `Endpoint ${prefix} returned ${res.status}.`;
      continue;
    }

    throw new Error(res.errorMessage || "Failed to load website demo requests.");
  }

  throw new Error(lastError);
}

export async function updateDemoRequestStatus(
  id: string,
  status: DemoRequestStatus
): Promise<DemoRequestRecord> {
  const orderedPrefixes = cachedPrefix
    ? [cachedPrefix, ...CANDIDATE_PREFIXES.filter((p) => p !== cachedPrefix)]
    : CANDIDATE_PREFIXES;

  let lastError = "Failed to update demo request status.";

  for (const prefix of orderedPrefixes) {
    const res = await authorizedRequest(`${prefix}/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });

    if (res.ok) {
      cachedPrefix = prefix;
      const updated = (res.data.data || res.data.demoRequest || res.data) as DemoRequestRecord;
      return updated;
    }

    if (res.status === 404 || res.status === 405) {
      lastError = res.errorMessage || `Endpoint ${prefix} returned ${res.status}.`;
      continue;
    }

    throw new Error(res.errorMessage || "Could not update demo request status.");
  }

  throw new Error(lastError);
}
