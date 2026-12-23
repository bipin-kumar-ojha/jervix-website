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

export interface SystemVisitStats {
  systemName: string;
  os: string;
  osVersion: string;
  deviceModel: string;
  deviceType: string;
  architecture: string;
  topBrowser: string;
  topLocation: string;
  totalVisits: number;
  uniqueVisitors: number;
  repeatVisits: number;
  lastVisitedAt: string;
}

export interface DailyVisitPoint {
  date: string;
  label: string;
  totalVisits: number;
  uniqueVisitors: number;
  repeatVisits: number;
}

export interface PageVisitStats {
  path: string;
  pageTitle: string;
  totalVisits: number;
  uniqueVisitors: number;
  repeatVisits: number;
  topBrowsers: string[];
  topLocations: string[];
  topSystems: string[];
  lastVisitedAt: string;
}

export interface LocationVisitStats {
  locationLabel: string;
  city: string;
  region: string;
  country: string;
  postalCode: string;
  totalVisits: number;
  uniqueVisitors: number;
  repeatVisits: number;
  topBrowsers: string[];
  topSystems: string[];
  topPath: string;
  lastVisitedAt: string;
}

export type VisitorTrafficType = "humans" | "bots" | "all";

export interface RecentVisitEvent {
  _id: string;
  path: string;
  pageTitle: string;
  visitorId: string;
  sessionId?: string;
  isRepeat: boolean;
  isPageRepeat: boolean;
  visitNumber: number;
  pageVisitNumber: number;
  isBot: boolean;
  botReason?: string;
  ipAddress: string;
  isp: string;
  browser: string;
  os: string;
  osVersion: string;
  deviceModel: string;
  deviceType: string;
  architecture: string;
  cpuCores?: number | null;
  memoryGb?: number | null;
  systemName: string;
  browserLabel: string;
  city: string;
  region: string;
  country: string;
  postalCode: string;
  latitude?: number | null;
  longitude?: number | null;
  locationSource: string;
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
  filteredBots: number;
  topPage: string;
  topLocation: string;
  topBrowser: string;
  topSystem: string;
}

export interface TrafficTypeCounts {
  humans?: number;
  bots?: number;
  all?: number;
}

export interface AdminAnalyticsDashboardData {
  summary: AnalyticsSummaryMetrics;
  counts?: TrafficTypeCounts;
  pages: PageVisitStats[];
  locations: LocationVisitStats[];
  browsers: BrowserVisitStats[];
  systems: SystemVisitStats[];
  dailyTrend: DailyVisitPoint[];
  recentVisits: RecentVisitEvent[];
  sourceMode: "live" | "empty";
  endpointUsed: string | null;
}

interface NavigatorUADataHighEntropy {
  platform?: string;
  platformVersion?: string;
  model?: string;
  architecture?: string;
  bitness?: string;
}

interface NavigatorWithExtras extends Navigator {
  userAgentData?: {
    platform?: string;
    mobile?: boolean;
    getHighEntropyValues?: (hints: string[]) => Promise<NavigatorUADataHighEntropy>;
  };
  deviceMemory?: number;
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
    host === "::ffff:127.0.0.1" ||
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

function parseDeviceModelFromUA(ua: string): string {
  // Android models typically appear before "Build/"
  const androidBuild = ua.match(/Android[^;]*;\s*([^;)]+?)\s+Build\//i);
  if (androidBuild?.[1]) {
    return androidBuild[1].trim();
  }
  if (/iPhone/i.test(ua)) return "Apple iPhone";
  if (/iPad/i.test(ua)) return "Apple iPad";
  if (/Macintosh|Mac OS X/i.test(ua)) return "Apple Mac";
  if (/CrOS/i.test(ua)) return "Chromebook";
  if (/Windows NT/i.test(ua)) return "Windows PC";
  if (/Linux/i.test(ua)) return "Linux System";
  return "";
}

function buildSystemName(params: {
  os: string;
  osVersion?: string;
  deviceModel?: string;
  architecture?: string;
  deviceType: string;
}): string {
  const { os, osVersion, deviceModel, architecture, deviceType } = params;
  const archTag = architecture
    ? architecture === "arm" || architecture === "arm64"
      ? "Apple Silicon / ARM64"
      : architecture === "x86"
        ? "x64"
        : architecture
    : "";

  if (deviceModel && os === "Android") {
    return `${deviceModel} (${os}${osVersion ? ` ${osVersion}` : ""})`;
  }
  if (os === "macOS") {
    const ver = osVersion ? ` ${osVersion.split(".")[0]}` : "";
    const chip = archTag ? ` · ${archTag}` : "";
    return `Apple Mac (macOS${ver}${chip})`;
  }
  if (os === "Windows") {
    const ver = osVersion ? ` ${osVersion}` : "";
    const bit = architecture ? ` · ${architecture}` : "";
    return `Windows${ver} PC${bit}`;
  }
  if (os === "iOS") {
    const ver = osVersion ? ` ${osVersion.split(".")[0]}` : "";
    return `${deviceModel || "Apple iPhone"} (iOS${ver})`;
  }
  if (os === "Linux") {
    return `Linux Workstation${architecture ? ` (${architecture})` : ""}`;
  }
  return [deviceModel || deviceType, os, osVersion].filter(Boolean).join(" · ") || "Unknown System";
}

export function detectBrowserInfo(uaInput?: string): {
  browser: string;
  os: string;
  osVersion: string;
  deviceModel: string;
  deviceType: string;
  architecture: string;
  systemName: string;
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
  let osVersion = "";
  if (/iPhone|iPad|iPod/i.test(ua)) {
    os = "iOS";
    const iosMatch = ua.match(/OS (\d+[_\d]*)/i);
    if (iosMatch?.[1]) osVersion = iosMatch[1].replace(/_/g, ".");
  } else if (/Android/i.test(ua)) {
    os = "Android";
    const androidMatch = ua.match(/Android\s+(\d+(?:\.\d+)?)/i);
    if (androidMatch?.[1]) osVersion = androidMatch[1];
  } else if (/Mac OS X|Macintosh/i.test(ua)) {
    os = "macOS";
    const macMatch = ua.match(/Mac OS X\s+(\d+[_\d]*)/i);
    if (macMatch?.[1]) osVersion = macMatch[1].replace(/_/g, ".");
  } else if (/Windows/i.test(ua)) {
    os = "Windows";
    if (/Windows NT 10\.0/i.test(ua)) osVersion = "10/11";
    else if (/Windows NT 6\.3/i.test(ua)) osVersion = "8.1";
    else if (/Windows NT 6\.1/i.test(ua)) osVersion = "7";
  } else if (/Linux/i.test(ua)) {
    os = "Linux";
  }

  let deviceType = "Desktop";
  if (/iPad|Tablet/i.test(ua)) deviceType = "Tablet";
  else if (/Mobile|iPhone|iPod|Android/i.test(ua)) deviceType = "Mobile";

  const architecture = /arm64|aarch64/i.test(ua)
    ? "ARM64"
    : /x86_64|Win64|WOW64|amd64/i.test(ua)
      ? "x64"
      : "";

  const deviceModel = parseDeviceModelFromUA(ua);
  const systemName = buildSystemName({
    os,
    osVersion,
    deviceModel,
    architecture,
    deviceType,
  });

  return {
    browser,
    os,
    osVersion,
    deviceModel,
    deviceType,
    architecture,
    systemName,
    browserLabel: `${browser} · ${os} (${deviceType})`,
  };
}

async function detectEnrichedSystemProfile() {
  const base = detectBrowserInfo();
  const nav = typeof navigator !== "undefined" ? (navigator as NavigatorWithExtras) : undefined;
  const cpuCores = typeof nav?.hardwareConcurrency === "number" ? nav.hardwareConcurrency : null;
  const memoryGb = typeof nav?.deviceMemory === "number" ? nav.deviceMemory : null;

  let os = base.os;
  let osVersion = base.osVersion;
  let deviceModel = base.deviceModel;
  let architecture = base.architecture;

  try {
    if (nav?.userAgentData?.getHighEntropyValues) {
      const hints = await nav.userAgentData.getHighEntropyValues([
        "platform",
        "platformVersion",
        "model",
        "architecture",
        "bitness",
      ]);

      if (hints.platform) {
        os = hints.platform;
      }
      if (hints.platformVersion) {
        if (os === "Windows") {
          const major = Number.parseInt(hints.platformVersion.split(".")[0] || "0", 10);
          osVersion = major >= 13 ? "11" : major >= 1 ? "10" : osVersion;
        } else {
          osVersion = hints.platformVersion;
        }
      }
      if (hints.model) {
        deviceModel = hints.model.trim();
      }
      if (hints.architecture) {
        architecture =
          hints.architecture === "arm"
            ? "ARM64"
            : hints.bitness === "64"
              ? "x64"
              : hints.architecture;
      }
    }
  } catch {
    // High-entropy client hints unavailable on this browser; fallback UA values apply
  }

  const systemName = buildSystemName({
    os,
    osVersion,
    deviceModel,
    architecture,
    deviceType: base.deviceType,
  });

  return {
    ...base,
    os,
    osVersion,
    deviceModel,
    architecture,
    cpuCores,
    memoryGb,
    systemName,
  };
}

async function getAlreadyGrantedBrowserCoordinates(): Promise<{
  latitude?: number;
  longitude?: number;
}> {
  if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
    return {};
  }

  try {
    if (navigator.permissions?.query) {
      const perm = await navigator.permissions.query({ name: "geolocation" });
      // Never trigger an unexpected browser location prompt on page navigation;
      // read coordinates strictly when the user has already granted access.
      if (perm.state !== "granted") {
        return {};
      }
    } else {
      return {};
    }

    return await new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (pos) =>
          resolve({
            latitude: Number(pos.coords.latitude.toFixed(4)),
            longitude: Number(pos.coords.longitude.toFixed(4)),
          }),
        () => resolve({}),
        { maximumAge: 600_000, timeout: 1500 }
      );
    });
  } catch {
    return {};
  }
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
  const [systemProfile, coords] = await Promise.all([
    detectEnrichedSystemProfile(),
    getAlreadyGrantedBrowserCoordinates(),
  ]);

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
    browser: systemProfile.browser,
    os: systemProfile.os,
    osVersion: systemProfile.osVersion,
    deviceModel: systemProfile.deviceModel,
    deviceType: systemProfile.deviceType,
    architecture: systemProfile.architecture,
    cpuCores: systemProfile.cpuCores,
    memoryGb: systemProfile.memoryGb,
    systemName: systemProfile.systemName,
    browserLabel: systemProfile.browserLabel,
    userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "",
    timezone,
    language,
    referrer,
    screen: screenLabel,
    latitude: coords.latitude ?? null,
    longitude: coords.longitude ?? null,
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

function buildTopLabelsFromEvents(
  events: RecentVisitEvent[],
  pick: (ev: RecentVisitEvent) => string
): string[] {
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

function buildDailyTrendFromEvents(events: RecentVisitEvent[]): DailyVisitPoint[] {
  const dayMap = new Map<
    string,
    { totalVisits: number; visitors: Set<string>; repeatVisits: number }
  >();

  for (const ev of events) {
    const d = new Date(ev.visitedAt);
    if (Number.isNaN(d.getTime())) continue;
    const key = d.toISOString().slice(0, 10);
    const cur = dayMap.get(key) || {
      totalVisits: 0,
      visitors: new Set<string>(),
      repeatVisits: 0,
    };
    cur.totalVisits += 1;
    if (ev.visitorId) cur.visitors.add(ev.visitorId);
    if (ev.isRepeat || ev.isPageRepeat) cur.repeatVisits += 1;
    dayMap.set(key, cur);
  }

  return Array.from(dayMap.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(-14)
    .map(([date, info]) => {
      const d = new Date(`${date}T00:00:00`);
      const label = Number.isNaN(d.getTime())
        ? date
        : d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
      return {
        date,
        label,
        totalVisits: info.totalVisits,
        uniqueVisitors: info.visitors.size,
        repeatVisits: info.repeatVisits,
      };
    });
}

function isLoopbackIp(ip: string): boolean {
  const trimmed = ip.trim().toLowerCase();
  return trimmed === "127.0.0.1" || trimmed === "::1" || trimmed === "::ffff:127.0.0.1";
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

  const rawRecent = Array.isArray(payload.recentVisits) ? payload.recentVisits : [];
  const recentVisits: RecentVisitEvent[] = rawRecent
    .map((item, idx): RecentVisitEvent | null => {
      const obj = item as Record<string, unknown>;
      const host = String(obj.host || "");
      const referrer = String(obj.referrer || "");
      const ipAddress = String(obj.ipAddress || obj.ip || obj.clientIp || "").trim();

      if (
        (host && isLocalhostHost(host)) ||
        /^https?:\/\/(localhost|127\.0\.0\.1)\b/i.test(referrer) ||
        isLoopbackIp(ipAddress)
      ) {
        return null;
      }

      const parsedBrowser = detectBrowserInfo(String(obj.userAgent || ""));
      const browser = String(obj.browser || parsedBrowser.browser);
      const os = String(obj.os || parsedBrowser.os);
      const osVersion = String(obj.osVersion || parsedBrowser.osVersion);
      const deviceModel = String(obj.deviceModel || parsedBrowser.deviceModel);
      const deviceType = String(obj.deviceType || parsedBrowser.deviceType);
      const architecture = String(obj.architecture || parsedBrowser.architecture);
      const systemName =
        String(obj.systemName || "").trim() ||
        buildSystemName({ os, osVersion, deviceModel, architecture, deviceType });
      const browserLabel = String(obj.browserLabel || `${browser} · ${os} (${deviceType})`);

      const city = String(obj.city || "");
      const region = String(obj.region || "");
      const country = String(obj.country || "");
      const postalCode = String(obj.postalCode || obj.postal || "");
      const locationLabel =
        (typeof obj.locationLabel === "string" && obj.locationLabel.trim()) ||
        [city, region, country].filter(Boolean).join(", ") ||
        String(obj.timezone || "Unknown Location");

      const botReasonRaw = obj.botReason ?? obj.botCategory ?? obj.botType;
      const botReason =
        typeof botReasonRaw === "string" && botReasonRaw.trim()
          ? botReasonRaw.trim()
          : undefined;
      const isBot =
        Boolean(obj.isBot) ||
        String(obj.visitorType || obj.trafficType || "").toLowerCase() === "bot" ||
        Boolean(botReason);

      return {
        _id: String(obj._id || obj.id || `visit-${idx}`),
        path: String(obj.path || "/"),
        pageTitle: String(obj.pageTitle || obj.path || "/"),
        visitorId: String(obj.visitorId || ""),
        sessionId: String(obj.sessionId || ""),
        isRepeat: Boolean(obj.isRepeat),
        isPageRepeat: Boolean(obj.isPageRepeat),
        visitNumber: Number(obj.visitNumber ?? (obj.isRepeat ? 2 : 1)),
        pageVisitNumber: Number(obj.pageVisitNumber ?? (obj.isPageRepeat ? 2 : 1)),
        isBot,
        botReason,
        ipAddress: ipAddress || "Pending backend IP",
        isp: String(obj.isp || ""),
        browser,
        os,
        osVersion,
        deviceModel,
        deviceType,
        architecture,
        cpuCores: typeof obj.cpuCores === "number" ? obj.cpuCores : null,
        memoryGb: typeof obj.memoryGb === "number" ? obj.memoryGb : null,
        systemName,
        browserLabel,
        city,
        region,
        country,
        postalCode,
        latitude: typeof obj.latitude === "number" ? obj.latitude : null,
        longitude: typeof obj.longitude === "number" ? obj.longitude : null,
        locationSource: String(
          obj.locationSource || (city ? "IP Geolocation" : obj.timezone ? "Browser Timezone" : "Unknown")
        ),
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
        const topSystems = toStringList(obj.topSystems);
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
          topSystems:
            topSystems.length > 0
              ? topSystems
              : buildTopLabelsFromEvents(matchingEvents, (ev) => ev.systemName),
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
          (typeof obj.locationLabel === "string" && obj.locationLabel.trim()) ||
          [city, region, country].filter(Boolean).join(", ") ||
          "Unknown Location";
        const matchingEvents = recentVisits.filter((ev) => ev.locationLabel === label);
        const topBrowsers = toStringList(obj.topBrowsers);
        const topSystems = toStringList(obj.topSystems);
        return {
          locationLabel: label,
          city,
          region,
          country,
          postalCode: String(obj.postalCode || ""),
          totalVisits: Number(obj.totalVisits ?? 0),
          uniqueVisitors: Number(obj.uniqueVisitors ?? 0),
          repeatVisits: Number(obj.repeatVisits ?? 0),
          topBrowsers:
            topBrowsers.length > 0
              ? topBrowsers
              : buildTopLabelsFromEvents(matchingEvents, (ev) => ev.browser),
          topSystems:
            topSystems.length > 0
              ? topSystems
              : buildTopLabelsFromEvents(matchingEvents, (ev) => ev.systemName),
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

  const systems: SystemVisitStats[] = Array.isArray(payload.systems)
    ? payload.systems.map((item) => {
        const obj = item as Record<string, unknown>;
        return {
          systemName: String(obj.systemName || "Unknown System"),
          os: String(obj.os || ""),
          osVersion: String(obj.osVersion || ""),
          deviceModel: String(obj.deviceModel || ""),
          deviceType: String(obj.deviceType || "Desktop"),
          architecture: String(obj.architecture || ""),
          topBrowser: String(obj.topBrowser || "—"),
          topLocation: String(obj.topLocation || "—"),
          totalVisits: Number(obj.totalVisits ?? 0),
          uniqueVisitors: Number(obj.uniqueVisitors ?? 0),
          repeatVisits: Number(obj.repeatVisits ?? 0),
          lastVisitedAt: String(obj.lastVisitedAt || new Date().toISOString()),
        };
      })
    : (() => {
        const sMap = new Map<
          string,
          {
            systemName: string;
            os: string;
            osVersion: string;
            deviceModel: string;
            deviceType: string;
            architecture: string;
            totalVisits: number;
            visitors: Set<string>;
            repeatVisits: number;
            browserCounts: Record<string, number>;
            locCounts: Record<string, number>;
            lastVisitedAt: string;
          }
        >();
        for (const ev of recentVisits) {
          const key = ev.systemName;
          const entry = sMap.get(key) || {
            systemName: ev.systemName,
            os: ev.os,
            osVersion: ev.osVersion,
            deviceModel: ev.deviceModel,
            deviceType: ev.deviceType,
            architecture: ev.architecture,
            totalVisits: 0,
            visitors: new Set<string>(),
            repeatVisits: 0,
            browserCounts: {},
            locCounts: {},
            lastVisitedAt: ev.visitedAt,
          };
          entry.totalVisits += 1;
          if (ev.visitorId) entry.visitors.add(ev.visitorId);
          if (ev.isRepeat || ev.isPageRepeat) entry.repeatVisits += 1;
          entry.browserCounts[ev.browser] = (entry.browserCounts[ev.browser] || 0) + 1;
          entry.locCounts[ev.locationLabel] = (entry.locCounts[ev.locationLabel] || 0) + 1;
          if (ev.visitedAt > entry.lastVisitedAt) entry.lastVisitedAt = ev.visitedAt;
          sMap.set(key, entry);
        }
        return Array.from(sMap.values())
          .map((item) => ({
            systemName: item.systemName,
            os: item.os,
            osVersion: item.osVersion,
            deviceModel: item.deviceModel,
            deviceType: item.deviceType,
            architecture: item.architecture,
            topBrowser: Object.entries(item.browserCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "—",
            topLocation: Object.entries(item.locCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "—",
            totalVisits: item.totalVisits,
            uniqueVisitors: item.visitors.size,
            repeatVisits: item.repeatVisits,
            lastVisitedAt: item.lastVisitedAt,
          }))
          .sort((a, b) => b.totalVisits - a.totalVisits);
      })();

  const dailyTrend: DailyVisitPoint[] = Array.isArray(payload.dailyTrend)
    ? payload.dailyTrend.map((item) => {
        const obj = item as Record<string, unknown>;
        const date = String(obj.date || "");
        const d = new Date(`${date}T00:00:00`);
        const label =
          (typeof obj.label === "string" && obj.label) ||
          (Number.isNaN(d.getTime())
            ? date
            : d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" }));
        return {
          date,
          label,
          totalVisits: Number(obj.totalVisits ?? 0),
          uniqueVisitors: Number(obj.uniqueVisitors ?? 0),
          repeatVisits: Number(obj.repeatVisits ?? 0),
        };
      })
    : buildDailyTrendFromEvents(recentVisits);

  const rawCounts =
    (payload.counts && typeof payload.counts === "object"
      ? (payload.counts as Record<string, unknown>)
      : null) ||
    (rawSummary.counts && typeof rawSummary.counts === "object"
      ? (rawSummary.counts as Record<string, unknown>)
      : null) ||
    (payload.tabCounts && typeof payload.tabCounts === "object"
      ? (payload.tabCounts as Record<string, unknown>)
      : null);

  const pickOptionalCount = (value: unknown): number | undefined => {
    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value === "string" && value.trim() && !Number.isNaN(Number(value))) {
      return Number(value);
    }
    return undefined;
  };

  const botEventsCount = recentVisits.filter((ev) => ev.isBot).length;
  const filteredBots =
    pickOptionalCount(
      rawSummary.filteredBots ??
        rawSummary.filteredBotsCount ??
        rawSummary.botVisits ??
        rawSummary.botsCount ??
        rawSummary.bots ??
        rawCounts?.bots ??
        payload.filteredBots ??
        payload.filteredBotsCount ??
        payload.botVisits
    ) ?? botEventsCount;

  const humansCount = pickOptionalCount(
    rawCounts?.humans ??
      rawCounts?.humanVisits ??
      rawCounts?.realVisitors ??
      rawSummary.humanVisits ??
      rawSummary.humans
  );
  const botsCount = pickOptionalCount(
    rawCounts?.bots ??
      rawCounts?.botVisits ??
      rawSummary.filteredBots ??
      rawSummary.filteredBotsCount ??
      rawSummary.botVisits ??
      payload.filteredBots
  );
  const allCount =
    pickOptionalCount(
      rawCounts?.all ??
        rawCounts?.total ??
        rawSummary.allTraffic ??
        rawSummary.allVisits
    ) ??
    (humansCount !== undefined && botsCount !== undefined
      ? humansCount + botsCount
      : undefined);

  const counts: TrafficTypeCounts | undefined =
    humansCount !== undefined || botsCount !== undefined || allCount !== undefined
      ? { humans: humansCount, bots: botsCount, all: allCount }
      : undefined;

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
      filteredBots,
      topPage: String(rawSummary.topPage || pages[0]?.path || "/"),
      topLocation: String(rawSummary.topLocation || locations[0]?.locationLabel || "—"),
      topBrowser: String(rawSummary.topBrowser || browsers[0]?.browserLabel || "—"),
      topSystem: String(rawSummary.topSystem || systems[0]?.systemName || "—"),
    },
    counts,
    pages,
    locations,
    browsers,
    systems,
    dailyTrend,
    recentVisits,
    sourceMode: "live",
    endpointUsed,
  };
}

export async function getAdminAnalyticsDashboard(params?: {
  days?: string;
  path?: string;
  search?: string;
  type?: VisitorTrafficType;
}): Promise<AdminAnalyticsDashboardData> {
  const qs = new URLSearchParams();
  qs.set("type", params?.type || "humans");
  if (params?.days && params.days !== "all") qs.set("days", params.days);
  if (params?.path) qs.set("path", params.path);
  if (params?.search?.trim()) qs.set("search", params.search.trim());
  const suffix = `/dashboard?${qs.toString()}`;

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
      filteredBots: 0,
      topPage: "—",
      topLocation: "—",
      topBrowser: "—",
      topSystem: "—",
    },
    pages: [],
    locations: [],
    browsers: [],
    systems: [],
    dailyTrend: [],
    recentVisits: [],
    sourceMode: "empty",
    endpointUsed: null,
  };
}
