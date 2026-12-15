import { authorizedRequest } from "./leadsApi";

export type OrganizationPlan = "free" | "pro" | "enterprise";
export type SubscriptionStatus = "active" | "inactive" | "expired";
export type PlatformStatus =
  | "pending"
  | "trial"
  | "active"
  | "past_due"
  | "expired"
  | "suspended"
  | "cancelled";

export interface OrganizationRecord {
  _id: string;
  name: string;
  displayName?: string;
  legalName?: string;
  orgCode?: string;
  industry?: string;
  companySize?: string;
  foundedYear?: number | null;
  description?: string;
  businessEmail?: string;
  phone?: string;
  website?: string;
  linkedIn?: string;
  registrationNumber?: string;
  gstNumber?: string;
  panNumber?: string;
  legalStructure?: string;
  logoUrl?: string;
  coverImageUrl?: string;
  primaryColor?: string;
  darkColor?: string;
  lightColor?: string;
  isVerified?: boolean;
  headOfficeLocationId?: string | { _id: string; name?: string; city?: string } | null;
  updatedBy?: string | { _id: string; name?: string; email?: string } | null;
  ownerId?: string | { _id: string; name?: string; email?: string } | null;
  plan?: OrganizationPlan;
  subscriptionKey?: string;
  subscriptionStatus?: SubscriptionStatus;
  activationCode?: string | null;
  activationCodeUsed?: boolean;
  expiresAt?: string | null;
  subscriptionExpiresAt?: string | null;
  platformStatus?: PlatformStatus;
  currentSubscriptionId?: string | null;
  activatedAt?: string | null;
  activatedBy?: string | { _id: string; name?: string; email?: string } | null;
  suspendedAt?: string | null;
  suspendedBy?: string | { _id: string; name?: string; email?: string } | null;
  suspensionReason?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface OrganizationListResult {
  organizations: OrganizationRecord[];
  endpointUsed: string;
  isSingleScopeFallback: boolean;
}

const CUSTOM_ORG_PATH = (import.meta.env.VITE_ORGANIZATIONS_PATH || "").trim();

const CANDIDATE_LIST_PATHS = [
  ...(CUSTOM_ORG_PATH ? [CUSTOM_ORG_PATH] : []),
  "/api/v1/organizations",
  "/api/organizations",
  "/api/v1/admin/organizations",
  "/api/admin/organizations",
  "/api/v1/org/all",
  "/api/org/all",
  "/api/v1/org/list",
  "/api/org/list",
  "/api/v1/org",
  "/api/org",
  "/api/v1/org/me",
  "/api/org/me",
];

let cachedWorkingListPath: string | null = null;

function isOrgLike(value: unknown): value is OrganizationRecord {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }
  const obj = value as Record<string, unknown>;
  return typeof obj._id === "string" || typeof obj.name === "string" || typeof obj.orgCode === "string";
}

function extractOrganizationsList(payload: Record<string, unknown>): OrganizationRecord[] | null {
  const nested =
    payload.data && !Array.isArray(payload.data) && typeof payload.data === "object"
      ? (payload.data as Record<string, unknown>)
      : null;

  const arrayCandidate =
    (Array.isArray(payload.data) && payload.data) ||
    (Array.isArray(payload.organizations) && payload.organizations) ||
    (Array.isArray(payload.orgs) && payload.orgs) ||
    (Array.isArray(payload.items) && payload.items) ||
    (Array.isArray(nested?.organizations) && nested.organizations) ||
    (Array.isArray(nested?.orgs) && nested.orgs) ||
    (Array.isArray(nested?.items) && nested.items) ||
    (Array.isArray(nested?.data) && nested.data) ||
    null;

  if (arrayCandidate) {
    return arrayCandidate.filter(isOrgLike);
  }

  const singleCandidate =
    (isOrgLike(payload.organization) && payload.organization) ||
    (isOrgLike(payload.org) && payload.org) ||
    (isOrgLike(payload.data) && payload.data) ||
    (isOrgLike(nested?.organization) && nested.organization) ||
    (isOrgLike(payload) && payload) ||
    null;

  if (singleCandidate) {
    return [singleCandidate];
  }

  return null;
}

export async function getOrganizations(): Promise<OrganizationListResult> {
  const orderedPaths = cachedWorkingListPath
    ? [cachedWorkingListPath, ...CANDIDATE_LIST_PATHS.filter((p) => p !== cachedWorkingListPath)]
    : CANDIDATE_LIST_PATHS;

  let lastError = "No organizations endpoint is available on https://api.jervix.com.";

  for (const path of orderedPaths) {
    const res = await authorizedRequest(path);

    if (res.ok) {
      const parsed = extractOrganizationsList(res.data);
      if (parsed !== null) {
        cachedWorkingListPath = path;
        return {
          organizations: parsed,
          endpointUsed: path,
          isSingleScopeFallback: path.endsWith("/me"),
        };
      }
      lastError = `Unexpected response structure from ${path}.`;
      continue;
    }

    if (res.status === 404 || res.status === 403 || res.status === 405) {
      lastError = res.errorMessage || `Endpoint ${path} returned ${res.status}.`;
      continue;
    }

    throw new Error(res.errorMessage || "Failed to load organizations.");
  }

  throw new Error(lastError);
}
