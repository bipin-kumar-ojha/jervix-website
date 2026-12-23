import { authorizedRequest } from "./leadsApi";

export const PRODUCT_LEAD_STATUSES = [
  "new",
  "contacted",
  "converted",
  "closed",
] as const;

export type ProductLeadStatus = (typeof PRODUCT_LEAD_STATUSES)[number];

export interface ProductLead {
  _id: string;
  productName: string;
  enquiryType: string;
  organizationName: string;
  organizationSize?: string;
  name: string;
  email: string;
  phone: string;
  timeline?: string;
  requirement?: string;
  serviceInterest: string;
  projectBrief: string;
  status: ProductLeadStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ProductLeadListResult {
  productLeads: ProductLead[];
  total: number;
  endpointUsed: string;
}

const LIST_ALL_ENDPOINTS = [
  "/api/v1/product-leads/all",
  "/api/product-leads/all",
  "/api/website-leads/products/all",
  "/api/website-leads/product-leads/all",
];

const ITEM_PREFIXES = [
  "/api/v1/product-leads",
  "/api/product-leads",
  "/api/website-leads/products",
];

let cachedListEndpoint: string | null = null;
let cachedItemPrefix: string | null = null;

function isProductLeadRecord(value: unknown): value is ProductLead {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }
  const obj = value as Record<string, unknown>;
  return (
    typeof obj._id === "string" ||
    typeof obj.productName === "string" ||
    typeof obj.name === "string" ||
    typeof obj.email === "string"
  );
}

function buildFilterQueryString(params: {
  status?: ProductLeadStatus | "";
  productName?: string;
  enquiryType?: string;
  search?: string;
}): string {
  const query = new URLSearchParams();
  if (params.status) {
    query.set("status", params.status);
  }
  if (params.productName && params.productName.trim()) {
    query.set("productName", params.productName.trim());
  }
  if (params.enquiryType && params.enquiryType.trim()) {
    query.set("enquiryType", params.enquiryType.trim());
  }
  if (params.search && params.search.trim()) {
    query.set("search", params.search.trim());
  }
  const qs = query.toString();
  return qs ? `?${qs}` : "";
}

function parseListPayload(payload: Record<string, unknown>): {
  list: ProductLead[];
  total: number;
} {
  const nested =
    payload.data && !Array.isArray(payload.data) && typeof payload.data === "object"
      ? (payload.data as Record<string, unknown>)
      : null;

  const listCandidate =
    (Array.isArray(payload.data) && payload.data) ||
    (Array.isArray(payload.productLeads) && payload.productLeads) ||
    (Array.isArray(payload.leads) && payload.leads) ||
    (Array.isArray(payload.items) && payload.items) ||
    (Array.isArray(nested?.productLeads) && nested.productLeads) ||
    (Array.isArray(nested?.leads) && nested.leads) ||
    (Array.isArray(nested?.items) && nested.items) ||
    (Array.isArray(nested?.data) && nested.data) ||
    [];

  const list = listCandidate.filter(isProductLeadRecord);
  const total = Number(payload.total ?? nested?.total ?? list.length);

  return { list, total: Number.isFinite(total) ? total : list.length };
}

export async function getProductLeads(params: {
  status?: ProductLeadStatus | "";
  productName?: string;
  enquiryType?: string;
  search?: string;
} = {}): Promise<ProductLeadListResult> {
  const qs = buildFilterQueryString(params);
  const orderedEndpoints = cachedListEndpoint
    ? [cachedListEndpoint, ...LIST_ALL_ENDPOINTS.filter((p) => p !== cachedListEndpoint)]
    : LIST_ALL_ENDPOINTS;

  let lastError = "Unable to load product enquiries from https://api.jervix.com.";

  for (const endpoint of orderedEndpoints) {
    const res = await authorizedRequest(`${endpoint}${qs}`);
    if (res.ok) {
      cachedListEndpoint = endpoint;
      const parsed = parseListPayload(res.data);
      return {
        productLeads: parsed.list,
        total: parsed.total,
        endpointUsed: endpoint,
      };
    }

    if (res.status === 404 || res.status === 405) {
      lastError = res.errorMessage || `Endpoint ${endpoint} returned ${res.status}.`;
      continue;
    }

    throw new Error(res.errorMessage || "Failed to load product enquiries.");
  }

  throw new Error(lastError);
}

export async function updateProductLeadStatus(
  id: string,
  status: ProductLeadStatus
): Promise<ProductLead> {
  const orderedPrefixes = cachedItemPrefix
    ? [cachedItemPrefix, ...ITEM_PREFIXES.filter((p) => p !== cachedItemPrefix)]
    : ITEM_PREFIXES;

  let lastError = "Failed to update product enquiry status.";

  for (const prefix of orderedPrefixes) {
    const res = await authorizedRequest(`${prefix}/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });

    if (res.ok) {
      cachedItemPrefix = prefix;
      const updated = (res.data.data || res.data.productLead || res.data) as ProductLead;
      return updated;
    }

    if (res.status === 404 || res.status === 405) {
      lastError = res.errorMessage || `Endpoint ${prefix} returned ${res.status}.`;
      continue;
    }

    throw new Error(res.errorMessage || "Could not update product enquiry status.");
  }

  throw new Error(lastError);
}

export async function deleteProductLead(id: string): Promise<void> {
  const orderedPrefixes = cachedItemPrefix
    ? [cachedItemPrefix, ...ITEM_PREFIXES.filter((p) => p !== cachedItemPrefix)]
    : ITEM_PREFIXES;

  let lastError = "Failed to delete product enquiry.";

  for (const prefix of orderedPrefixes) {
    const res = await authorizedRequest(`${prefix}/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });

    if (res.ok) {
      cachedItemPrefix = prefix;
      return;
    }

    if (res.status === 404 || res.status === 405) {
      lastError = res.errorMessage || `Endpoint ${prefix} returned ${res.status}.`;
      continue;
    }

    throw new Error(res.errorMessage || "Failed to delete product enquiry.");
  }

  throw new Error(lastError);
}
