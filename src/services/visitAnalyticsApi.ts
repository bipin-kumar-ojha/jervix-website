import { API_BASE_URL, authorizedRequest } from "./leadsApi";

export interface BrowserVisitStats {
  browserLabel: string;
  browser: string;
  os: string;
  deviceType: string;
  totalVisits: number;
  uniqueVisitors: number;
  repeatVisits: number;
  topLocation: string;
  lastVisitedAt: string;
}

export interface PageVisitStats {
  path: string;
  pageTitle: string;
  totalVisits: number;
  uniqueVisitors: number;
  repeatVisits: number;
  topBrowsers: string[];
  topLocations: string[];
  lastVisitedAt: string;
}

export interface LocationVisitStats {
  locationLabel: string;
  city: string;
  region: string;
  country: string;
  totalVisits: number;
  uniqueVisitors: number;
  repeatVisits: number;
  topBrowsers: string[];
  topPath: string;
  lastVisitedAt: string;
}

export interface RecentVisitEvent {
  _id: string;
  path: string;
  pageTitle: string;
  visitorId: string;
  isRepeat: boolean;
  isPageRepeat: boolean;
  visitNumber: number;
  pageVisitNumber: number;
  browser: string;
  os: string;
  deviceType: string;
  browserLabel: string;
  city: string;
  region: string;
  country: string;
  locationLabel: string;
  timezone: string;
  referrer: string;
  screen: string;
  host?: string;
  visitedAt: string;
}

export interface AnalyticsSummaryMetrics {
  totalVisits: number;
  uniqueVisitors: number;
  repeatVisits: number;
  repeatRate: number;
  topPage: string;
  topLocation: string;
  topBrowser: string;
}

export interface AdminAnalyticsDashboardData {
  summary: AnalyticsSummaryMetrics;
  pages: PageVisitStats[];
  locations: LocationVisitStats[];
  browsers: BrowserVisitStats[];
  recentVisits: RecentVisitEvent[];
  sourceMode: "live" | "empty";
  endpointUsed: string | null;
}

const VISITOR_ID_KEY = "jervix_visitor_id";
const SESSION_ID_KEY = "jervix_session_id";
const VISITED_PATHS_KEY = "jervix_visited_paths_v1";
const VISITOR_COUNT_KEY = "jervix_visitor_total_count_v1";
const CANDIDATE_PREFIXES = ["/api/v1/analytics", "/api/analytics"];

let cachedPublicPrefix: string | null = null;
let cachedAdminPrefix: string | null = null;
const recentTrackTimestamps = new Map<string, number>();

export function isLocalhostHost(hostname?: string): boolean {
  const host = (
    hostname ??
    (typeof window !== "undefined" ? window.location.hostname : "")
  )
    .trim()
    .toLowerCase();

  return (
    !host ||
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "::1" ||
    host === "[::1]" ||
    host.endsWith(".local") ||
    host.endsWith(".localhost")
  );
}

export function isLocalAnalyticsExcluded(): boolean {
  if (typeof window === "undefined") return true;
  if (import.meta.env.DEV) return true;
  return isLocalhostHost(window.location.hostname);
}

export function detectBrowserInfo(uaInput?: string): {
  browser: string;
  os: string;
  deviceType: string;
  browserLabel: string;
} {
  const ua = uaInput ?? (typeof navigator !== "undefined" ? navigator.userAgent : "");

  let browser = "Unknown Browser";
  const edgeMatch = ua.match(/Edg\/(\d+)/i);
  const oprMatch = ua.match(/(?:OPR|Opera)\/(\d+)/i);
  const samsungMatch = ua.match(/SamsungBrowser\/(\d+)/i);
  const chromeMatch = ua.match(/Chrome\/(\d+)/i);
  const firefoxMatch = ua.match(/Firefox\/(\d+)/i);
  const safariVersionMatch = ua.match(/Version\/(\d+)/i);

  if (edgeMatch) {
    browser = `Edge ${edgeMatch[1]}`;
  } else if (oprMatch) {
    browser = `Opera ${oprMatch[1]}`;
  } else if (samsungMatch) {
    browser = `Samsung Internet ${samsungMatch[1]}`;
  } else if (firefoxMatch) {
    browser = `Firefox ${firefoxMatch[1]}`;
  } else if (chromeMatch && !/Edg|OPR/i.test(ua)) {
    browser = `Chrome ${chromeMatch[1]}`;
  } else if (/Safari/i.test(ua) && !/Chrome|Chromium/i.test(ua)) {
    browser = safariVersionMatch ? `Safari ${safariVersionMatch[1]}` : "Safari";
  }

  let os = "Unknown OS";
  if (/iPhone|iPad|iPod/i.test(ua)) os = "iOS";
  else if (/Android/i.test(ua)) os = "Android";
  else if (/Mac OS X|Macintosh/i.test(ua)) os = "macOS";
  else if (/Windows/i.test(ua)) os = "Windows";
  else if (/Linux/i.test(ua)) os = "Linux";

  let deviceType = "Desktop";
  if (/iPad|Tablet/i.test(ua)) deviceType = "Tablet";
  else if (/Mobile|iPhone|iPod|Android/i.test(ua)) deviceType = "Mobile";

  return {
    browser,
    os,
    deviceType,
    browserLabel: `${browser} · ${os} (${deviceType})`,
  };
}

function generateClientId(prefix: string): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function normalizePathname(rawPath: string): string {
  const clean = (rawPath || "/").split("?")[0].split("#")[0].trim() || "/";
  if (clean.length > 1 && clean.endsWith("/")) {
    return clean.slice(0, -1);
  }
  return clean;
}

function getAndIncrementVisitorMetrics(path: string): {
  visitorId: string;
  sessionId: string;
  isRepeat: boolean;
  isPageRepeat: boolean;
  visitNumber: number;
  pageVisitNumber: number;
} {
  let visitorId = window.localStorage.getItem(VISITOR_ID_KEY) || "";
  const hadVisitorBefore = Boolean(visitorId);
  if (!visitorId) {
    visitorId = generateClientId("vis");
    window.localStorage.setItem(VISITOR_ID_KEY, visitorId);
  }

  let sessionId = window.sessionStorage.getItem(SESSION_ID_KEY) || "";
  if (!sessionId) {
    sessionId = generateClientId("ses");
    window.sessionStorage.setItem(SESSION_ID_KEY, sessionId);
  }

  const prevTotal = Number.parseInt(window.localStorage.getItem(VISITOR_COUNT_KEY) || "0", 10) || 0;
  const visitNumber = prevTotal + 1;
  window.localStorage.setItem(VISITOR_COUNT_KEY, String(visitNumber));

  let visitedPaths: Record<string, number> = {};
  try {
    const raw = window.localStorage.getItem(VISITED_PATHS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        visitedPaths = parsed as Record<string, number>;
      }
    }
  } catch {
    visitedPaths = {};
  }

  const prevPageVisits = visitedPaths[path] || 0;
  const pageVisitNumber = prevPageVisits + 1;
  visitedPaths[path] = pageVisitNumber;
  window.localStorage.setItem(VISITED_PATHS_KEY, JSON.stringify(visitedPaths));

  return {
    visitorId,
    sessionId,
    isRepeat: hadVisitorBefore || prevTotal > 0,
    isPageRepeat: prevPageVisits > 0,
    visitNumber,
    pageVisitNumber,
  };
}

export async function recordPageVisit(params: {
  path: string;
  pageTitle: string;
}): Promise<void> {
  if (isLocalAnalyticsExcluded()) {
    return;
  }

  const normalizedPath = normalizePathname(params.path);
  const now = Date.now();
  const prevTrack = recentTrackTimestamps.get(normalizedPath) || 0;
  if (now - prevTrack < 1800) {
    return;
  }
  recentTrackTimestamps.set(normalizedPath, now);

  const identity = getAndIncrementVisitorMetrics(normalizedPath);
  const browserInfo = detectBrowserInfo();
  const timezone =
    typeof Intl !== "undefined" ? Intl.DateTimeFormat().resolvedOptions().timeZone || "" : "";
  const language = typeof navigator !== "undefined" ? navigator.language || "en" : "en";
  const screenLabel =
    typeof window !== "undefined" ? `${window.screen.width}x${window.screen.height}` : "";
  const referrer = typeof document !== "undefined" ? document.referrer || "" : "";

  const payload = {
    path: normalizedPath,
    pageTitle: params.pageTitle || normalizedPath,
    host: window.location.hostname,
    visitorId: identity.visitorId,
    sessionId: identity.sessionId,
    isRepeat: identity.isRepeat,
    isPageRepeat: identity.isPageRepeat,
    visitNumber: identity.visitNumber,
    pageVisitNumber: identity.pageVisitNumber,
    browser: browserInfo.browser,
    os: browserInfo.os,
    deviceType: browserInfo.deviceType,
    browserLabel: browserInfo.browserLabel,
    userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "",
    timezone,
    language,
    referrer,
    screen: screenLabel,
  };

  const orderedPrefixes = cachedPublicPrefix
    ? [cachedPublicPrefix, ...CANDIDATE_PREFIXES.filter((p) => p !== cachedPublicPrefix)]
    : CANDIDATE_PREFIXES;

  for (const prefix of orderedPrefixes) {
    try {
      const response = await fetch(`${API_BASE_URL}${prefix}/visit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true,
      });

      if (response.ok) {
        cachedPublicPrefix = prefix;
        return;
      }

      if (response.status === 404 || response.status === 405) {
        continue;
      }
      return;
    } catch {
      return;
    }
  }
}

function toStringList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
}

function buildTopLabelsFromEvents(events: RecentVisitEvent[], pick: (ev: RecentVisitEvent) => string): string[] {
  const counts = new Map<string, number>();
  for (const ev of events) {
    const label = pick(ev).trim();
    if (!label) continue;
    counts.set(label, (counts.get(label) || 0) + 1);
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([label, n]) => `${label} (${n})`);
}

function normalizeAdminDashboardPayload(
  raw: Record<string, unknown>,
  endpointUsed: string
): AdminAnalyticsDashboardData {
  const payload =
    raw.data && typeof raw.data === "object" && !Array.isArray(raw.data)
      ? (raw.data as Record<string, unknown>)
      : raw;

  const rawSummary =
    payload.summary && typeof payload.summary === "object"
      ? (payload.summary as Record<string, unknown>)
      : {};

  // Defensively filter out any historical localhost records if backend returned them
  const rawRecent = Array.isArray(payload.recentVisits) ? payload.recentVisits : [];
  const recentVisits: RecentVisitEvent[] = rawRecent
    .map((item, idx): RecentVisitEvent | null => {
      const obj = item as Record<string, unknown>;
      const host = String(obj.host || "");
      const referrer = String(obj.referrer || "");
      if (isLocalhostHost(host) || /^https?:\/\/(localhost|127\.0\.0\.1)\b/i.test(referrer)) {
        return null;
      }
      const parsedBrowser = detectBrowserInfo(String(obj.userAgent || ""));
      const browser = String(obj.browser || parsedBrowser.browser);
      const os = String(obj.os || parsedBrowser.os);
      const deviceType = String(obj.deviceType || parsedBrowser.deviceType);
      const browserLabel = String(obj.browserLabel || `${browser} · ${os} (${deviceType})`);
      const city = String(obj.city || "");
      const region = String(obj.region || "");
      const country = String(obj.country || "");
      const locationLabel =
        (typeof obj.locationLabel === "string" && obj.locationLabel) ||
        [city, region, country].filter(Boolean).join(", ") ||
        String(obj.timezone || "Unknown Location");

      return {
        _id: String(obj._id || obj.id || `visit-${idx}`),
        path: String(obj.path || "/"),
        pageTitle: String(obj.pageTitle || obj.path || "/"),
        visitorId: String(obj.visitorId || ""),
        isRepeat: Boolean(obj.isRepeat),
        isPageRepeat: Boolean(obj.isPageRepeat),
        visitNumber: Number(obj.visitNumber ?? (obj.isRepeat ? 2 : 1)),
        pageVisitNumber: Number(obj.pageVisitNumber ?? (obj.isPageRepeat ? 2 : 1)),
        browser,
        os,
        deviceType,
        browserLabel,
        city,
        region,
        country,
        locationLabel,
        timezone: String(obj.timezone || ""),
        referrer: referrer || "Direct",
        screen: String(obj.screen || ""),
        host,
        visitedAt: String(obj.visitedAt || obj.createdAt || new Date().toISOString()),
      };
    })
    .filter((item): item is RecentVisitEvent => item !== null);

  const pages: PageVisitStats[] = Array.isArray(payload.pages)
    ? payload.pages.map((item) => {
        const obj = item as Record<string, unknown>;
        const path = String(obj.path || "/");
        const matchingEvents = recentVisits.filter((ev) => ev.path === path);
        const topBrowsers = toStringList(obj.topBrowsers);
        const topLocations = toStringList(obj.topLocations);
        return {
          path,
          pageTitle: String(obj.pageTitle || path),
          totalVisits: Number(obj.totalVisits ?? 0),
          uniqueVisitors: Number(obj.uniqueVisitors ?? 0),
          repeatVisits: Number(obj.repeatVisits ?? 0),
          topBrowsers:
            topBrowsers.length > 0
              ? topBrowsers
              : buildTopLabelsFromEvents(matchingEvents, (ev) => ev.browser),
          topLocations:
            topLocations.length > 0
              ? topLocations
              : buildTopLabelsFromEvents(matchingEvents, (ev) => ev.locationLabel),
          lastVisitedAt: String(obj.lastVisitedAt || new Date().toISOString()),
        };
      })
    : [];

  const locations: LocationVisitStats[] = Array.isArray(payload.locations)
    ? payload.locations.map((item) => {
        const obj = item as Record<string, unknown>;
        const city = String(obj.city || "");
        const region = String(obj.region || "");
        const country = String(obj.country || "");
        const label =
          (typeof obj.locationLabel === "string" && obj.locationLabel) ||
          [city, region, country].filter(Boolean).join(", ") ||
          "Unknown Location";
        const matchingEvents = recentVisits.filter((ev) => ev.locationLabel === label);
        const topBrowsers = toStringList(obj.topBrowsers);
        return {
          locationLabel: label,
          city,
          region,
          country,
          totalVisits: Number(obj.totalVisits ?? 0),
          uniqueVisitors: Number(obj.uniqueVisitors ?? 0),
          repeatVisits: Number(obj.repeatVisits ?? 0),
          topBrowsers:
            topBrowsers.length > 0
              ? topBrowsers
              : buildTopLabelsFromEvents(matchingEvents, (ev) => ev.browser),
          topPath: String(obj.topPath || "/"),
          lastVisitedAt: String(obj.lastVisitedAt || new Date().toISOString()),
        };
      })
    : [];

  const browsers: BrowserVisitStats[] = Array.isArray(payload.browsers)
    ? payload.browsers.map((item) => {
        const obj = item as Record<string, unknown>;
        const browser = String(obj.browser || "Unknown Browser");
        const os = String(obj.os || "");
        const deviceType = String(obj.deviceType || "Desktop");
        const browserLabel =
          (typeof obj.browserLabel === "string" && obj.browserLabel) ||
          [browser, os].filter(Boolean).join(" · ");
        return {
          browserLabel,
          browser,
          os,
          deviceType,
          totalVisits: Number(obj.totalVisits ?? 0),
          uniqueVisitors: Number(obj.uniqueVisitors ?? 0),
          repeatVisits: Number(obj.repeatVisits ?? 0),
          topLocation: String(obj.topLocation || "—"),
          lastVisitedAt: String(obj.lastVisitedAt || new Date().toISOString()),
        };
      })
    : (() => {
        const bMap = new Map<
          string,
          {
            browserLabel: string;
            browser: string;
            os: string;
            deviceType: string;
            totalVisits: number;
            visitors: Set<string>;
            repeatVisits: number;
            locCounts: Record<string, number>;
            lastVisitedAt: string;
          }
        >();
        for (const ev of recentVisits) {
          const key = ev.browserLabel;
          const entry = bMap.get(key) || {
            browserLabel: key,
            browser: ev.browser,
            os: ev.os,
            deviceType: ev.deviceType,
            totalVisits: 0,
            visitors: new Set<string>(),
            repeatVisits: 0,
            locCounts: {},
            lastVisitedAt: ev.visitedAt,
          };
          entry.totalVisits += 1;
          if (ev.visitorId) entry.visitors.add(ev.visitorId);
          if (ev.isRepeat || ev.isPageRepeat) entry.repeatVisits += 1;
          entry.locCounts[ev.locationLabel] = (entry.locCounts[ev.locationLabel] || 0) + 1;
          if (ev.visitedAt > entry.lastVisitedAt) entry.lastVisitedAt = ev.visitedAt;
          bMap.set(key, entry);
        }
        return Array.from(bMap.values())
          .map((item) => ({
            browserLabel: item.browserLabel,
            browser: item.browser,
            os: item.os,
            deviceType: item.deviceType,
            totalVisits: item.totalVisits,
            uniqueVisitors: item.visitors.size,
            repeatVisits: item.repeatVisits,
            topLocation: Object.entries(item.locCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "—",
            lastVisitedAt: item.lastVisitedAt,
          }))
          .sort((a, b) => b.totalVisits - a.totalVisits);
      })();

  const totalVisits = Number(rawSummary.totalVisits ?? 0);
  const repeatVisits = Number(rawSummary.repeatVisits ?? 0);

  return {
    summary: {
      totalVisits,
      uniqueVisitors: Number(rawSummary.uniqueVisitors ?? 0),
      repeatVisits,
      repeatRate: Number(
        rawSummary.repeatRate ?? (totalVisits > 0 ? Math.round((repeatVisits / totalVisits) * 100) : 0)
      ),
      topPage: String(rawSummary.topPage || pages[0]?.path || "/"),
      topLocation: String(rawSummary.topLocation || locations[0]?.locationLabel || "—"),
      topBrowser: String(rawSummary.topBrowser || browsers[0]?.browserLabel || "—"),
    },
    pages,
    locations,
    browsers,
    recentVisits,
    sourceMode: "live",
    endpointUsed,
  };
}

export async function getAdminAnalyticsDashboard(params?: {
  days?: string;
  path?: string;
  search?: string;
}): Promise<AdminAnalyticsDashboardData> {
  const qs = new URLSearchParams();
  if (params?.days && params.days !== "all") qs.set("days", params.days);
  if (params?.path) qs.set("path", params.path);
  if (params?.search?.trim()) qs.set("search", params.search.trim());
  const suffix = `/dashboard${qs.toString() ? `?${qs.toString()}` : ""}`;

  const orderedPrefixes = cachedAdminPrefix
    ? [cachedAdminPrefix, ...CANDIDATE_PREFIXES.filter((p) => p !== cachedAdminPrefix)]
    : CANDIDATE_PREFIXES;

  for (const prefix of orderedPrefixes) {
    const res = await authorizedRequest(`${prefix}${suffix}`, { method: "GET" });
    if (res.ok) {
      cachedAdminPrefix = prefix;
      return normalizeAdminDashboardPayload(res.data, `${prefix}${suffix}`);
    }
    if (res.status === 404 || res.status === 405) {
      continue;
    }
    throw new Error(res.errorMessage || "Failed to load website visit analytics.");
  }

  return {
    summary: {
      totalVisits: 0,
      uniqueVisitors: 0,
      repeatVisits: 0,
      repeatRate: 0,
      topPage: "—",
      topLocation: "—",
      topBrowser: "—",
    },
    pages: [],
    locations: [],
    browsers: [],
    recentVisits: [],
    sourceMode: "empty",
    endpointUsed: null,
  };
}
