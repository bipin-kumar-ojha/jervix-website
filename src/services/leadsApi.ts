export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "https://api.jervix.com"
).replace(/\/+$/, "");

export const ALLOWED_ADMIN_EMAIL = "admin@jervix.com";
const SESSION_STORAGE_KEY = "jervix_admin_session";
export const AUTH_CHANGE_EVENT = "jervix-auth-changed";

export type LeadStatus = "new" | "contacted" | "converted" | "closed";
export type LeadType = "client" | "career" | "product";

export interface WebsiteLead {
  _id: string;
  organizationName?: string;
  organisationName?: string;
  companyName?: string;
  name?: string;
  yourName?: string;
  email: string;
  phone: string;
  serviceInterest?: string;
  projectBrief?: string;
  leadType?: LeadType;
  productName?: string;
  role?: string;
  currentStatus?: string;
  portfolio?: string;
  skills?: string;
  message?: string;
  employeeSize?: string;
  status: LeadStatus;
  createdAt: string;
  updatedAt: string;
}

export interface LeadListPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface LeadListResult {
  leads: WebsiteLead[];
  pagination: LeadListPagination;
}

export interface AdminUser {
  _id?: string;
  name?: string;
  email: string;
}

export interface AdminSession {
  token: string | null;
  user: AdminUser;
  loggedInAt: string;
}

function notifyAuthChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  }
}

export function getAdminSession(): AdminSession | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw) as Partial<AdminSession> | null;
    const email = parsed?.user?.email?.trim().toLowerCase();
    if (email !== ALLOWED_ADMIN_EMAIL) {
      window.localStorage.removeItem(SESSION_STORAGE_KEY);
      return null;
    }

    return {
      token: typeof parsed?.token === "string" && parsed.token ? parsed.token : null,
      user: {
        _id: parsed?.user?._id,
        name: parsed?.user?.name || "Admin",
        email: ALLOWED_ADMIN_EMAIL,
      },
      loggedInAt: parsed?.loggedInAt || new Date().toISOString(),
    };
  } catch {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
    return null;
  }
}

export function clearAdminSession() {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
    notifyAuthChange();
  }
}

function saveAdminSession(session: AdminSession) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
    notifyAuthChange();
  }
}

function extractAuthPayload(payload: Record<string, unknown>) {
  const nested =
    payload.data && typeof payload.data === "object"
      ? (payload.data as Record<string, unknown>)
      : null;

  const rawToken =
    payload.token ||
    payload.accessToken ||
    nested?.token ||
    nested?.accessToken ||
    null;

  const rawUser =
    (payload.user && typeof payload.user === "object"
      ? (payload.user as Record<string, unknown>)
      : null) ||
    (nested?.user && typeof nested.user === "object"
      ? (nested.user as Record<string, unknown>)
      : null);

  return {
    token: typeof rawToken === "string" && rawToken.length > 0 ? rawToken : null,
    user: rawUser
      ? {
          _id: typeof rawUser._id === "string" ? rawUser._id : undefined,
          name: typeof rawUser.name === "string" ? rawUser.name : "Admin",
          email:
            typeof rawUser.email === "string"
              ? rawUser.email.trim().toLowerCase()
              : ALLOWED_ADMIN_EMAIL,
        }
      : { name: "Admin", email: ALLOWED_ADMIN_EMAIL },
  };
}

function extractApiError(payload: unknown, fallback: string): string {
  if (!payload || typeof payload !== "object") {
    return fallback;
  }

  const record = payload as Record<string, unknown>;
  if (Array.isArray(record.errors) && record.errors.length > 0) {
    const first = record.errors[0] as Record<string, unknown> | undefined;
    if (first && typeof first.msg === "string") {
      return first.msg;
    }
  }

  if (typeof record.message === "string" && record.message.trim().length > 0) {
    return record.message;
  }

  return fallback;
}

export async function authorizedRequest(path: string, init: RequestInit = {}) {
  const session = getAdminSession();
  const headers = new Headers(init.headers);
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (session?.token) {
    headers.set("Authorization", `Bearer ${session.token}`);
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      credentials: "include",
      headers,
    });
  } catch {
    throw new Error("Unable to reach the server. Please verify your connection and try again.");
  }

  const data = (await response.json().catch(() => null)) as Record<string, unknown> | null;

  if (response.status === 401) {
    clearAdminSession();
    throw new Error("Session expired or unauthorized. Please sign in again.");
  }

  return {
    ok: response.ok,
    status: response.status,
    data: data || {},
    errorMessage: response.ok
      ? null
      : extractApiError(data, "Request failed. Please try again."),
  };
}

async function authorizedFetch(path: string, init: RequestInit = {}) {
  const res = await authorizedRequest(path, init);
  if (!res.ok) {
    throw new Error(res.errorMessage || "Request failed. Please try again.");
  }
  return res.data;
}

export async function loginAdmin(emailInput: string, password: string): Promise<AdminSession> {
  const normalizedEmail = emailInput.trim().toLowerCase();

  if (normalizedEmail !== ALLOWED_ADMIN_EMAIL) {
    throw new Error("Invalid email or password.");
  }

  if (!password) {
    throw new Error("Password is required.");
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/api/v1/auth/login`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: normalizedEmail,
        password,
      }),
    });
  } catch {
    throw new Error("Unable to reach the authentication service. Please try again.");
  }

  const payload = (await response.json().catch(() => null)) as Record<string, unknown> | null;

  if (!response.ok) {
    throw new Error(extractApiError(payload, "Invalid email or password."));
  }

  const { token, user } = extractAuthPayload(payload || {});
  if (user.email !== ALLOWED_ADMIN_EMAIL) {
    throw new Error("Invalid email or password.");
  }

  const session: AdminSession = {
    token,
    user,
    loggedInAt: new Date().toISOString(),
  };

  saveAdminSession(session);
  return session;
}

export async function logoutAdmin() {
  try {
    const session = getAdminSession();
    if (session) {
      const headers = new Headers();
      if (session.token) {
        headers.set("Authorization", `Bearer ${session.token}`);
      }
      await fetch(`${API_BASE_URL}/api/v1/auth/logout`, {
        method: "POST",
        credentials: "include",
        headers,
      }).catch(() => null);
    }
  } finally {
    clearAdminSession();
  }
}

export async function getWebsiteLeads(params: {
  status?: LeadStatus | "";
  search?: string;
  page?: number;
  limit?: number;
}): Promise<LeadListResult> {
  const query = new URLSearchParams();
  if (params.status) {
    query.set("status", params.status);
  }
  if (params.search && params.search.trim().length > 0) {
    query.set("search", params.search.trim());
  }
  if (params.page && params.page > 0) {
    query.set("page", String(params.page));
  }
  if (params.limit && params.limit > 0) {
    query.set("limit", String(params.limit));
  }

  const qs = query.toString();
  const payload = await authorizedFetch(`/api/website-leads${qs ? `?${qs}` : ""}`);

  const nested =
    payload.data && !Array.isArray(payload.data) && typeof payload.data === "object"
      ? (payload.data as Record<string, unknown>)
      : null;

  const listCandidate =
    (Array.isArray(payload.data) && payload.data) ||
    (Array.isArray(payload.leads) && payload.leads) ||
    (Array.isArray(payload.items) && payload.items) ||
    (Array.isArray(nested?.leads) && nested.leads) ||
    (Array.isArray(nested?.items) && nested.items) ||
    (Array.isArray(nested?.data) && nested.data) ||
    [];

  const rawPagination =
    (payload.pagination && typeof payload.pagination === "object"
      ? (payload.pagination as Record<string, unknown>)
      : null) ||
    (payload.meta && typeof payload.meta === "object"
      ? (payload.meta as Record<string, unknown>)
      : null) ||
    (nested?.pagination && typeof nested.pagination === "object"
      ? (nested.pagination as Record<string, unknown>)
      : null);

  const page = Number(rawPagination?.page ?? payload.page ?? nested?.page ?? params.page ?? 1);
  const limit = Number(
    rawPagination?.limit ?? payload.limit ?? nested?.limit ?? params.limit ?? 20
  );
  const total = Number(
    rawPagination?.total ??
      rawPagination?.totalItems ??
      payload.total ??
      nested?.total ??
      listCandidate.length
  );
  const totalPages = Math.max(
    1,
    Number(
      rawPagination?.totalPages ??
        rawPagination?.pages ??
        payload.totalPages ??
        payload.pages ??
        Math.ceil(total / Math.max(1, limit))
    )
  );

  return {
    leads: listCandidate as WebsiteLead[],
    pagination: {
      page,
      limit,
      total,
      totalPages,
    },
  };
}

export async function getWebsiteLeadById(id: string): Promise<WebsiteLead> {
  const payload = await authorizedFetch(`/api/website-leads/${encodeURIComponent(id)}`);
  const lead = (payload.data || payload.lead || payload) as WebsiteLead;
  return lead;
}

export async function updateWebsiteLead(
  id: string,
  updates: Partial<
    Pick<WebsiteLead, "status" | "serviceInterest" | "projectBrief" | "employeeSize">
  >
): Promise<WebsiteLead> {
  const payload = await authorizedFetch(`/api/website-leads/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(updates),
  });
  const lead = (payload.data || payload.lead || payload) as WebsiteLead;
  return lead;
}

export async function deleteWebsiteLead(id: string): Promise<void> {
  await authorizedFetch(`/api/website-leads/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}
