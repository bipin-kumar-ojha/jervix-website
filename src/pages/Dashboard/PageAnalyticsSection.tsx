import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import type {
  AdminAnalyticsDashboardData,
  AnalyticsSummaryMetrics,
  RecentVisitEvent,
  TrafficTypeCounts,
  VisitorTrafficType,
} from "../../services/visitAnalyticsApi";
import "./PageAnalyticsSection.scss";

type AnalyticsTabId = "overview" | "logs" | "pages" | "geoSystems";

interface PageAnalyticsSectionProps {
  analytics: AdminAnalyticsDashboardData;
  humanSummary?: AnalyticsSummaryMetrics | null;
  humanPageCount?: number;
  humanLocationCount?: number;
  trafficCounts?: TrafficTypeCounts;
  trafficType: VisitorTrafficType;
  subTab: AnalyticsTabId;
  days: string;
  loading: boolean;
  error: string | null;
  onTrafficTypeChange: (nextType: VisitorTrafficType) => void;
  onSubTabChange: (nextTab: AnalyticsTabId) => void;
  onDaysChange: (nextDays: string) => void;
  onRefresh: () => void;
}

const TRAFFIC_TABS: Array<{ id: VisitorTrafficType; label: string }> = [
  { id: "humans", label: "Real Visitors" },
  { id: "bots", label: "Bots & Crawlers" },
  { id: "all", label: "All Traffic" },
];

function formatBotBadge(botReason?: string): string {
  const raw = (botReason || "").trim();
  if (!raw) return "Bot · Automated";

  const key = raw.toLowerCase().replace(/[\s-]+/g, "_");
  if (key.includes("cloud") || key.includes("datacenter") || key.includes("hosting") || key.includes("isp")) {
    return "Bot · Cloud ISP";
  }
  if (key.includes("preview") || key.includes("unfurl") || key.includes("social")) {
    return "Bot · Link Preview";
  }
  if (key.includes("burst") || key.includes("rate") || key.includes("flood")) {
    return "Bot · Burst Rate";
  }
  if (key.includes("crawl") || key.includes("spider") || key.includes("search")) {
    return "Bot · Crawler";
  }
  if (key.includes("headless") || key.includes("automation") || key.includes("script")) {
    return "Bot · Automation";
  }

  const formatted = raw
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
  return formatted.toLowerCase().startsWith("bot")
    ? formatted
    : `Bot · ${formatted}`;
}

function formatDateTime(iso?: string): { date: string; time: string } {
  if (!iso) return { date: "—", time: "" };
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return { date: "—", time: "" };
  return {
    date: d.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    time: d.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
}

export default function PageAnalyticsSection({
  analytics,
  humanSummary,
  humanPageCount,
  humanLocationCount,
  trafficCounts,
  trafficType,
  subTab,
  days,
  loading,
  error,
  onTrafficTypeChange,
  onSubTabChange,
  onDaysChange,
  onRefresh,
}: PageAnalyticsSectionProps) {
  const [search, setSearch] = useState("");
  const [selectedPath, setSelectedPath] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedSystem, setSelectedSystem] = useState("");
  const [selectedIp, setSelectedIp] = useState("");
  const [repeatOnly, setRepeatOnly] = useState(false);
  const [inspectedVisit, setInspectedVisit] = useState<RecentVisitEvent | null>(null);
  const [hoveredDayIdx, setHoveredDayIdx] = useState<number | null>(null);

  const normalizedSearch = search.trim().toLowerCase();

  const effectiveSummary = humanSummary ?? analytics.summary;
  const effectivePageCount = humanPageCount ?? analytics.pages.length;
  const effectiveLocationCount = humanLocationCount ?? analytics.locations.length;
  const filteredBotsCount =
    trafficCounts?.bots ??
    humanSummary?.filteredBots ??
    analytics.summary.filteredBots ??
    0;

  const getTrafficTabCount = (id: VisitorTrafficType): number | undefined => {
    if (id === "humans") {
      return trafficCounts?.humans ?? (humanSummary ? humanSummary.totalVisits : undefined);
    }
    if (id === "bots") {
      return trafficCounts?.bots ?? (filteredBotsCount > 0 ? filteredBotsCount : undefined);
    }
    return trafficCounts?.all;
  };

  const filteredPages = useMemo(() => {
    if (!normalizedSearch) return analytics.pages;
    return analytics.pages.filter(
      (p) =>
        p.path.toLowerCase().includes(normalizedSearch) ||
        p.pageTitle.toLowerCase().includes(normalizedSearch) ||
        p.topLocations.some((l) => l.toLowerCase().includes(normalizedSearch)) ||
        p.topSystems.some((s) => s.toLowerCase().includes(normalizedSearch))
    );
  }, [analytics.pages, normalizedSearch]);

  const filteredLocations = useMemo(() => {
    if (!normalizedSearch) return analytics.locations;
    return analytics.locations.filter(
      (loc) =>
        loc.locationLabel.toLowerCase().includes(normalizedSearch) ||
        loc.city.toLowerCase().includes(normalizedSearch) ||
        loc.region.toLowerCase().includes(normalizedSearch) ||
        loc.country.toLowerCase().includes(normalizedSearch) ||
        loc.topPath.toLowerCase().includes(normalizedSearch)
    );
  }, [analytics.locations, normalizedSearch]);

  const filteredSystems = useMemo(() => {
    if (!normalizedSearch) return analytics.systems;
    return analytics.systems.filter(
      (sys) =>
        sys.systemName.toLowerCase().includes(normalizedSearch) ||
        sys.os.toLowerCase().includes(normalizedSearch) ||
        sys.deviceType.toLowerCase().includes(normalizedSearch) ||
        sys.topBrowser.toLowerCase().includes(normalizedSearch) ||
        sys.topLocation.toLowerCase().includes(normalizedSearch)
    );
  }, [analytics.systems, normalizedSearch]);

  const filteredRecent = useMemo(() => {
    return analytics.recentVisits.filter((visit) => {
      if (trafficType === "humans" && visit.isBot) return false;
      if (trafficType === "bots" && !visit.isBot) return false;
      if (selectedPath && visit.path !== selectedPath) return false;
      if (selectedLocation && visit.locationLabel !== selectedLocation) return false;
      if (selectedSystem && visit.systemName !== selectedSystem) return false;
      if (selectedIp && visit.ipAddress !== selectedIp) return false;
      if (repeatOnly && !visit.isRepeat && !visit.isPageRepeat) return false;
      if (!normalizedSearch) return true;
      return (
        visit.path.toLowerCase().includes(normalizedSearch) ||
        visit.pageTitle.toLowerCase().includes(normalizedSearch) ||
        visit.ipAddress.toLowerCase().includes(normalizedSearch) ||
        visit.systemName.toLowerCase().includes(normalizedSearch) ||
        visit.browser.toLowerCase().includes(normalizedSearch) ||
        visit.locationLabel.toLowerCase().includes(normalizedSearch) ||
        visit.city.toLowerCase().includes(normalizedSearch) ||
        visit.isp.toLowerCase().includes(normalizedSearch) ||
        visit.timezone.toLowerCase().includes(normalizedSearch) ||
        (visit.botReason && visit.botReason.toLowerCase().includes(normalizedSearch))
      );
    });
  }, [
    analytics.recentVisits,
    normalizedSearch,
    repeatOnly,
    selectedIp,
    selectedLocation,
    selectedPath,
    selectedSystem,
    trafficType,
  ]);

  const deviceBreakdown = useMemo(() => {
    const counts: Record<string, number> = { Desktop: 0, Mobile: 0, Tablet: 0 };
    if (analytics.systems.length > 0) {
      for (const s of analytics.systems) {
        const key = s.deviceType in counts ? s.deviceType : "Desktop";
        counts[key] += s.totalVisits;
      }
    } else {
      for (const v of analytics.recentVisits) {
        const key = v.deviceType in counts ? v.deviceType : "Desktop";
        counts[key] += 1;
      }
    }
    const total = counts.Desktop + counts.Mobile + counts.Tablet;
    return [
      { label: "Desktop", count: counts.Desktop, color: "#0a2540" },
      { label: "Mobile", count: counts.Mobile, color: "#2f80ed" },
      { label: "Tablet", count: counts.Tablet, color: "#c59b43" },
    ].map((item) => ({
      ...item,
      pct: total > 0 ? Math.round((item.count / total) * 100) : 0,
      total,
    }));
  }, [analytics.recentVisits, analytics.systems]);

  const trendPoints = analytics.dailyTrend;
  const maxDailyVisits = Math.max(
    1,
    ...trendPoints.map((pt) => pt.totalVisits)
  );
  const maxPageVisits = Math.max(
    1,
    ...analytics.pages.slice(0, 7).map((p) => p.totalVisits)
  );
  const maxCityVisits = Math.max(
    1,
    ...analytics.locations.slice(0, 6).map((l) => l.totalVisits)
  );

  const activeHoveredPoint =
    hoveredDayIdx !== null && trendPoints[hoveredDayIdx]
      ? trendPoints[hoveredDayIdx]
      : trendPoints[trendPoints.length - 1] || null;

  const hasActiveFilter = Boolean(
    selectedPath || selectedLocation || selectedSystem || selectedIp || repeatOnly
  );

  const jumpToLogsWithFilter = (filter: {
    path?: string;
    location?: string;
    system?: string;
    ip?: string;
  }) => {
    if (filter.path !== undefined) setSelectedPath(filter.path);
    if (filter.location !== undefined) setSelectedLocation(filter.location);
    if (filter.system !== undefined) setSelectedSystem(filter.system);
    if (filter.ip !== undefined) setSelectedIp(filter.ip);
    onSubTabChange("logs");
  };

  return (
    <div className="analytics-root">
      {analytics.sourceMode === "empty" && (
        <div className="analytics-banner-info" role="status">
          <span>
            Connect <code>/api/v1/analytics/*</code> on{" "}
            <strong>https://api.jervix.com</strong> to stream live production IP
            addresses, exact visitor cities, system hardware profiles, and
            graphical trends (localhost traffic is excluded).
          </span>
        </div>
      )}

      {error && (
        <div className="leads-alert" role="alert">
          <span>{error}</span>
          <button
            type="button"
            className="leads-btn leads-btn--ghost"
            onClick={onRefresh}
          >
            Retry
          </button>
        </div>
      )}

      {/* KPI SUMMARY (Always anchored on Real Human Visitors) */}
      <section className="analytics-kpis" aria-label="Real visitor traffic overview">
        <article className="analytics-kpi analytics-kpi--navy">
          <span className="analytics-kpi__label">Total Visits</span>
          <strong className="analytics-kpi__value">
            {effectiveSummary.totalVisits.toLocaleString()}
          </strong>
          <div className="analytics-kpi__foot">
            <span className="analytics-kpi__meta">
              {effectivePageCount} tracked public pages
            </span>
            <span
              className="analytics-kpi__filtered-pill"
              title="Automated bots and crawlers excluded from human metrics"
            >
              Filtered Bots: {filteredBotsCount.toLocaleString()}
            </span>
          </div>
        </article>

        <article className="analytics-kpi analytics-kpi--blue">
          <span className="analytics-kpi__label">Unique Visitors</span>
          <strong className="analytics-kpi__value">
            {effectiveSummary.uniqueVisitors.toLocaleString()}
          </strong>
          <span className="analytics-kpi__meta">
            {effectiveLocationCount} locations detected (IP approx.)
          </span>
        </article>

        <article className="analytics-kpi analytics-kpi--gold">
          <span className="analytics-kpi__label">Repeated Pageviews</span>
          <strong className="analytics-kpi__value">
            {effectiveSummary.repeatVisits.toLocaleString()}
          </strong>
          <span className="analytics-kpi__meta">
            {effectiveSummary.repeatRate}% returning human share
          </span>
        </article>

        <article className="analytics-kpi analytics-kpi--teal">
          <span className="analytics-kpi__label">Top System &amp; City</span>
          <strong
            className="analytics-kpi__value analytics-kpi__value--compact"
            title={effectiveSummary.topSystem}
          >
            {effectiveSummary.topSystem}
          </strong>
          <span
            className="analytics-kpi__meta"
            title={`${effectiveSummary.topLocation} (Approximate IP geolocation)`}
          >
            Top city (IP approx.): {effectiveSummary.topLocation}
          </span>
        </article>
      </section>

      {/* STRUCTURED ANALYTICS WORKSPACE */}
      <section className="analytics-shell">
        <div className="analytics-topbar">
          <div className="analytics-subtabs" role="tablist" aria-label="Analytics views">
            <button
              type="button"
              role="tab"
              aria-selected={subTab === "overview"}
              className={`analytics-subtab ${subTab === "overview" ? "is-active" : ""}`}
              onClick={() => onSubTabChange("overview")}
            >
              Overview &amp; Charts
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={subTab === "logs"}
              className={`analytics-subtab ${subTab === "logs" ? "is-active" : ""}`}
              onClick={() => onSubTabChange("logs")}
            >
              Visitor Logs (IP &amp; System)
              <span>{filteredRecent.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={subTab === "pages"}
              className={`analytics-subtab ${subTab === "pages" ? "is-active" : ""}`}
              onClick={() => onSubTabChange("pages")}
            >
              Pages
              <span>{filteredPages.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={subTab === "geoSystems"}
              className={`analytics-subtab ${subTab === "geoSystems" ? "is-active" : ""}`}
              onClick={() => onSubTabChange("geoSystems")}
            >
              Cities &amp; Systems
              <span>{filteredLocations.length}</span>
            </button>
          </div>

          <div className="analytics-controls">
            <select
              aria-label="Date range"
              value={days}
              onChange={(e) => onDaysChange(e.target.value)}
            >
              <option value="all">All Time</option>
              <option value="30">Last 30 Days</option>
              <option value="7">Last 7 Days</option>
            </select>

            <button
              type="button"
              className="leads-btn leads-btn--ghost"
              onClick={onRefresh}
              disabled={loading}
            >
              {loading ? "Refreshing..." : "Refresh"}
            </button>
          </div>
        </div>

        <div className="analytics-filterbar">
          <div className="analytics-search">
            <input
              type="search"
              placeholder="Search IP address, city, system name, browser, or /page..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <label className="leads-check-pill">
            <input
              type="checkbox"
              checked={repeatOnly}
              onChange={(e) => setRepeatOnly(e.target.checked)}
            />
            <span>Repeated visits only</span>
          </label>
        </div>

        {hasActiveFilter && (
          <div className="analytics-active-filters">
            {selectedPath && (
              <button
                type="button"
                className="analytics-filter-chip"
                onClick={() => setSelectedPath("")}
              >
                Page: {selectedPath} ✕
              </button>
            )}
            {selectedLocation && (
              <button
                type="button"
                className="analytics-filter-chip"
                onClick={() => setSelectedLocation("")}
              >
                City: {selectedLocation} ✕
              </button>
            )}
            {selectedSystem && (
              <button
                type="button"
                className="analytics-filter-chip"
                onClick={() => setSelectedSystem("")}
              >
                System: {selectedSystem} ✕
              </button>
            )}
            {selectedIp && (
              <button
                type="button"
                className="analytics-filter-chip"
                onClick={() => setSelectedIp("")}
              >
                IP: {selectedIp} ✕
              </button>
            )}
            {repeatOnly && (
              <button
                type="button"
                className="analytics-filter-chip"
                onClick={() => setRepeatOnly(false)}
              >
                Repeated Only ✕
              </button>
            )}
          </div>
        )}

        <div className="analytics-body">
          {/* TAB 1: GRAPHICAL OVERVIEW */}
          {subTab === "overview" && (
            <div className="analytics-charts-stack">
              {/* DAILY TRAFFIC CHART */}
              <article className="analytics-card">
                <div className="analytics-card__head">
                  <div>
                    <h3>Daily Traffic &amp; Repeat Trend</h3>
                    <p>Visual comparison of total visits and returning visitors per day</p>
                  </div>
                  <div className="analytics-legend">
                    <span>
                      <i style={{ background: "#2f80ed" }} /> Total Visits
                    </span>
                    <span>
                      <i style={{ background: "#c59b43" }} /> Repeated Visits
                    </span>
                  </div>
                </div>

                <div className="analytics-card__inner">
                  {trendPoints.length === 0 ? (
                    <div className="leads-empty">
                      No daily visit trend data available yet.
                    </div>
                  ) : (
                    <div className="analytics-trend-wrap">
                      <svg
                        viewBox="0 0 760 220"
                        role="img"
                        aria-label="Daily page visits chart"
                      >
                        {[0.25, 0.5, 0.75, 1].map((ratio) => {
                          const y = 180 - Math.round(150 * ratio);
                          return (
                            <line
                              key={ratio}
                              x1="36"
                              y1={y}
                              x2="744"
                              y2={y}
                              stroke="#e2e8f0"
                              strokeDasharray="4 4"
                            />
                          );
                        })}
                        <line x1="36" y1="180" x2="744" y2="180" stroke="#cbd5e1" />

                        {trendPoints.map((pt, idx) => {
                          const slotWidth = 700 / Math.max(trendPoints.length, 1);
                          const xCenter = 40 + idx * slotWidth + slotWidth / 2;
                          const barW = Math.min(26, Math.max(10, slotWidth * 0.42));
                          const totalH = Math.max(
                            4,
                            Math.round((pt.totalVisits / maxDailyVisits) * 145)
                          );
                          const repeatH = Math.max(
                            pt.repeatVisits > 0 ? 4 : 0,
                            Math.round((pt.repeatVisits / maxDailyVisits) * 145)
                          );

                          return (
                            <g
                              key={pt.date}
                              style={{ cursor: "pointer" }}
                              onMouseEnter={() => setHoveredDayIdx(idx)}
                            >
                              <rect
                                x={xCenter - barW - 2}
                                y={180 - totalH}
                                width={barW}
                                height={totalH}
                                rx="4"
                                fill="#2f80ed"
                              />
                              <rect
                                x={xCenter + 2}
                                y={180 - repeatH}
                                width={barW}
                                height={repeatH}
                                rx="4"
                                fill="#c59b43"
                              />
                              <text
                                x={xCenter}
                                y="202"
                                textAnchor="middle"
                                fontSize="11"
                                fill="#64748b"
                                fontWeight="600"
                              >
                                {pt.label}
                              </text>
                            </g>
                          );
                        })}
                      </svg>

                      {activeHoveredPoint && (
                        <div className="analytics-trend-tooltip">
                          <strong>{activeHoveredPoint.label}</strong>
                          <span>
                            Total: {activeHoveredPoint.totalVisits.toLocaleString()}
                          </span>
                          <span>
                            Unique:{" "}
                            {activeHoveredPoint.uniqueVisitors.toLocaleString()}
                          </span>
                          <span>
                            Repeats:{" "}
                            {activeHoveredPoint.repeatVisits.toLocaleString()}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </article>

              {/* PAGES BAR CHART + DEVICE DONUT */}
              <div className="analytics-charts-two">
                <article className="analytics-card">
                  <div className="analytics-card__head">
                    <div>
                      <h3>Top Visited Pages</h3>
                      <p>Click any bar to inspect IP, city &amp; system logs for that route</p>
                    </div>
                    <span className="leads-count-pill">
                      {analytics.pages.length} routes
                    </span>
                  </div>

                  <div className="analytics-card__inner">
                    {analytics.pages.length === 0 ? (
                      <div className="leads-empty">No page metrics recorded yet.</div>
                    ) : (
                      <div className="analytics-bars">
                        {analytics.pages.slice(0, 7).map((page) => {
                          const widthPct = Math.max(
                            6,
                            Math.round((page.totalVisits / maxPageVisits) * 100)
                          );
                          return (
                            <button
                              type="button"
                              key={page.path}
                              className="analytics-bar-row"
                              onClick={() =>
                                jumpToLogsWithFilter({ path: page.path })
                              }
                            >
                              <div className="analytics-bar-row__top">
                                <span className="analytics-bar-row__name">
                                  {page.path}
                                </span>
                                <span className="analytics-bar-row__nums">
                                  <strong>{page.totalVisits.toLocaleString()}</strong>{" "}
                                  visits · {page.repeatVisits.toLocaleString()} repeat
                                </span>
                              </div>
                              <div className="analytics-bar-row__track">
                                <div
                                  className="analytics-bar-row__fill"
                                  style={{ width: `${widthPct}%` }}
                                />
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </article>

                <article className="analytics-card">
                  <div className="analytics-card__head">
                    <div>
                      <h3>Device &amp; System Split</h3>
                      <p>Visitor hardware distribution across sessions</p>
                    </div>
                  </div>

                  <div className="analytics-card__inner">
                    {deviceBreakdown[0].total === 0 ? (
                      <div className="leads-empty">
                        No system breakdown recorded yet.
                      </div>
                    ) : (
                      <div className="analytics-donut-layout">
                        <div className="analytics-donut-svg">
                          <svg viewBox="0 0 120 120" aria-hidden="true">
                            {(() => {
                              const radius = 46;
                              const circumference = 2 * Math.PI * radius;
                              let offset = 0;
                              return deviceBreakdown.map((seg) => {
                                const len =
                                  (seg.count / Math.max(1, seg.total)) *
                                  circumference;
                                const el = (
                                  <circle
                                    key={seg.label}
                                    cx="60"
                                    cy="60"
                                    r={radius}
                                    fill="none"
                                    stroke={seg.color}
                                    strokeWidth="14"
                                    strokeDasharray={`${len} ${circumference}`}
                                    strokeDashoffset={-offset}
                                  />
                                );
                                offset += len;
                                return el;
                              });
                            })()}
                          </svg>
                          <div className="analytics-donut-svg__center">
                            <strong>{deviceBreakdown[0].total.toLocaleString()}</strong>
                            <span>Sessions</span>
                          </div>
                        </div>

                        <div className="analytics-donut-legend">
                          {deviceBreakdown.map((seg) => (
                            <div
                              key={seg.label}
                              className="analytics-donut-legend__row"
                            >
                              <span className="analytics-donut-legend__label">
                                <i style={{ background: seg.color }} />
                                {seg.label}
                              </span>
                              <strong>
                                {seg.count.toLocaleString()} ({seg.pct}%)
                              </strong>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              </div>

              {/* TOP CITIES DISTRIBUTION */}
              <article className="analytics-card">
                <div className="analytics-card__head">
                  <div>
                    <h3>
                      Top Visitor Cities{" "}
                      <abbr
                        className="analytics-approx-tag"
                        title="City and PIN estimates come from public IP routing; carrier networks can map nearby regions"
                      >
                        IP approx.
                      </abbr>
                    </h3>
                    <p>Click a city to filter matching IP addresses and systems in Visitor Logs</p>
                  </div>
                  <span className="leads-count-pill">
                    {analytics.locations.length} cities
                  </span>
                </div>

                <div className="analytics-card__inner">
                  {analytics.locations.length === 0 ? (
                    <div className="leads-empty">
                      No city distribution recorded yet.
                    </div>
                  ) : (
                    <div className="analytics-bars">
                      {analytics.locations.slice(0, 6).map((loc) => {
                        const widthPct = Math.max(
                          6,
                          Math.round((loc.totalVisits / maxCityVisits) * 100)
                        );
                        return (
                          <button
                            type="button"
                            key={loc.locationLabel}
                            className="analytics-bar-row"
                            onClick={() =>
                              jumpToLogsWithFilter({
                                location: loc.locationLabel,
                              })
                            }
                          >
                            <div className="analytics-bar-row__top">
                              <span className="analytics-bar-row__name">
                                {loc.locationLabel}
                              </span>
                              <span className="analytics-bar-row__nums">
                                <strong>{loc.totalVisits.toLocaleString()}</strong>{" "}
                                visits · Top page {loc.topPath}
                              </span>
                            </div>
                            <div className="analytics-bar-row__track">
                              <div
                                className="analytics-bar-row__fill analytics-bar-row__fill--gold"
                                style={{ width: `${widthPct}%` }}
                              />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </article>
            </div>
          )}

          {/* TAB 2: VISITOR LOGS (IP, APPROX CITY, SYSTEM NAME) */}
          {subTab === "logs" && (
            <div className="analytics-card">
              <div className="analytics-card__head analytics-card__head--logs">
                <div>
                  <h3>Individual Visitor Logs</h3>
                  <p>
                    Click any row to view full IP network details, approximate city coordinates, and hardware profile
                  </p>
                </div>

                <div className="analytics-logs-controls">
                  <div
                    className="analytics-traffic-segmented"
                    role="tablist"
                    aria-label="Filter visitor logs by traffic type"
                  >
                    {TRAFFIC_TABS.map((tab) => {
                      const count = getTrafficTabCount(tab.id);
                      const isActive = trafficType === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          className={`analytics-traffic-tab${isActive ? " is-active" : ""}`}
                          onClick={() => onTrafficTypeChange(tab.id)}
                        >
                          <span>{tab.label}</span>
                          {count !== undefined && (
                            <span className="analytics-traffic-count">
                              {count.toLocaleString()}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <span className="leads-count-pill">
                    {filteredRecent.length} visits
                  </span>
                </div>
              </div>

              {filteredRecent.length === 0 ? (
                <div className="leads-empty">
                  {hasActiveFilter || normalizedSearch
                    ? "No visitor logs match your current filters."
                    : trafficType === "bots"
                      ? "No bot hits recorded in this range."
                      : trafficType === "humans"
                        ? "No real visitor sessions recorded in this range."
                        : "No visitor traffic recorded in this range."}
                </div>
              ) : (
                <>
                  <div className="analytics-table-scroll">
                    <table className="analytics-table">
                      <thead>
                        <tr>
                          <th>Time</th>
                          <th>IP Address &amp; Network</th>
                          <th>City &amp; Location (IP Approx.)</th>
                          <th>System Name &amp; Browser</th>
                          <th>Visited Page</th>
                          <th>Visit Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredRecent.slice(0, 100).map((visit) => {
                          const dt = formatDateTime(visit.visitedAt);
                          const isMutedBot = trafficType === "all" && visit.isBot;
                          return (
                            <tr
                              key={visit._id}
                              className={isMutedBot ? "is-bot-row" : undefined}
                              onClick={() => setInspectedVisit(visit)}
                            >
                              <td>
                                <strong>{dt.date}</strong>
                                <span className="analytics-sub">{dt.time}</span>
                              </td>
                              <td>
                                <span className="analytics-ip-pill">
                                  {visit.ipAddress}
                                </span>
                                <span className="analytics-sub">
                                  {visit.isp || "Public Network"}
                                </span>
                              </td>
                              <td>
                                <strong>{visit.locationLabel}</strong>
                                <span className="analytics-sub">
                                  {visit.postalCode ? `PIN ${visit.postalCode} · ` : ""}
                                  <abbr
                                    className="analytics-approx-tag"
                                    title="Approximate city and PIN derived from IP routing; carrier networks may map to a nearby hub"
                                  >
                                    IP approx.
                                  </abbr>
                                  {visit.timezone ? ` · ${visit.timezone}` : ""}
                                </span>
                              </td>
                              <td>
                                <span className="analytics-system-tag">
                                  {visit.systemName}
                                </span>
                                <span className="analytics-sub">
                                  {visit.browser}
                                  {visit.screen ? ` · ${visit.screen}` : ""}
                                </span>
                              </td>
                              <td>
                                <span className="analytics-route-pill">
                                  {visit.path}
                                </span>
                                <span className="analytics-sub">
                                  {visit.referrer || "Direct"}
                                </span>
                              </td>
                              <td>
                                {visit.isBot ? (
                                  <span
                                    className="leads-bot-badge"
                                    title={visit.botReason || "Automated crawler traffic"}
                                  >
                                    {formatBotBadge(visit.botReason)}
                                  </span>
                                ) : (
                                  <span
                                    className={`leads-visit-badge ${
                                      visit.isPageRepeat || visit.isRepeat
                                        ? "is-repeat"
                                        : "is-new"
                                    }`}
                                  >
                                    {visit.isPageRepeat
                                      ? `Repeat Page · #${visit.pageVisitNumber}`
                                      : visit.isRepeat
                                        ? `Returning · #${visit.visitNumber}`
                                        : "First Visit · #1"}
                                  </span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* MOBILE CARDS */}
                  <div className="analytics-mobile-list" style={{ padding: "0.95rem" }}>
                    {filteredRecent.slice(0, 60).map((visit) => {
                      const dt = formatDateTime(visit.visitedAt);
                      const isMutedBot = trafficType === "all" && visit.isBot;
                      return (
                        <article
                          key={visit._id}
                          className={`analytics-mcard${isMutedBot ? " is-bot-row" : ""}`}
                          onClick={() => setInspectedVisit(visit)}
                        >
                          <div className="analytics-mcard__head">
                            <span className="analytics-route-pill">{visit.path}</span>
                            {visit.isBot ? (
                              <span
                                className="leads-bot-badge"
                                title={visit.botReason || "Automated crawler traffic"}
                              >
                                {formatBotBadge(visit.botReason)}
                              </span>
                            ) : (
                              <span
                                className={`leads-visit-badge ${
                                  visit.isPageRepeat || visit.isRepeat
                                    ? "is-repeat"
                                    : "is-new"
                                }`}
                              >
                                {visit.isPageRepeat
                                  ? `Repeat · #${visit.pageVisitNumber}`
                                  : visit.isRepeat
                                    ? `Returning · #${visit.visitNumber}`
                                    : "First Visit · #1"}
                              </span>
                            )}
                          </div>

                          <div className="analytics-mcard__grid">
                            <div className="analytics-mcard__cell">
                              <span>IP Address</span>
                              <strong>{visit.ipAddress}</strong>
                            </div>
                            <div className="analytics-mcard__cell">
                              <span>City &amp; Location (IP approx.)</span>
                              <strong>
                                {visit.locationLabel}
                                {visit.postalCode ? ` · PIN ${visit.postalCode}` : ""}
                              </strong>
                            </div>
                            <div className="analytics-mcard__cell">
                              <span>System Name</span>
                              <strong>{visit.systemName}</strong>
                            </div>
                            <div className="analytics-mcard__cell">
                              <span>Browser &amp; Time</span>
                              <strong>
                                {visit.browser} · {dt.date} {dt.time}
                              </strong>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          )}

          {/* TAB 3: PAGE TRAFFIC */}
          {subTab === "pages" && (
            <div className="analytics-card">
              <div className="analytics-card__head">
                <div>
                  <h3>Traffic by Page Route</h3>
                  <p>Click any route row to filter Visitor Logs for that page</p>
                </div>
                <span className="leads-count-pill">
                  {filteredPages.length} pages
                </span>
              </div>

              {filteredPages.length === 0 ? (
                <div className="leads-empty">
                  No production page traffic recorded yet.
                </div>
              ) : (
                <>
                  <div className="analytics-table-scroll">
                    <table className="analytics-table">
                      <thead>
                        <tr>
                          <th>Page Route</th>
                          <th>Total Visits</th>
                          <th>Unique Visitors</th>
                          <th>Repeated Visits</th>
                          <th>Top City</th>
                          <th>Top System</th>
                          <th>Last Visit</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredPages.map((row) => {
                          const repeatPct =
                            row.totalVisits > 0
                              ? Math.round((row.repeatVisits / row.totalVisits) * 100)
                              : 0;
                          const dt = formatDateTime(row.lastVisitedAt);
                          return (
                            <tr
                              key={row.path}
                              onClick={() =>
                                jumpToLogsWithFilter({ path: row.path })
                              }
                            >
                              <td>
                                <span className="analytics-route-pill">
                                  {row.path}
                                </span>
                                <span className="analytics-sub">
                                  {row.pageTitle}
                                </span>
                              </td>
                              <td>
                                <strong>{row.totalVisits.toLocaleString()}</strong>
                              </td>
                              <td>{row.uniqueVisitors.toLocaleString()}</td>
                              <td>
                                <span className="leads-repeat-pill">
                                  {row.repeatVisits.toLocaleString()} ({repeatPct}
                                  %)
                                </span>
                              </td>
                              <td>{row.topLocations[0] || "—"}</td>
                              <td>{row.topSystems[0] || row.topBrowsers[0] || "—"}</td>
                              <td>
                                <strong>{dt.date}</strong>
                                <span className="analytics-sub">{dt.time}</span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  <div className="analytics-mobile-list" style={{ padding: "0.95rem" }}>
                    {filteredPages.map((row) => (
                      <article
                        key={row.path}
                        className="analytics-mcard"
                        onClick={() => jumpToLogsWithFilter({ path: row.path })}
                      >
                        <div className="analytics-mcard__head">
                          <span className="analytics-route-pill">{row.path}</span>
                          <span className="leads-repeat-pill">
                            {row.repeatVisits} repeat
                          </span>
                        </div>
                        <div className="analytics-mcard__grid">
                          <div className="analytics-mcard__cell">
                            <span>Total / Unique</span>
                            <strong>
                              {row.totalVisits} total · {row.uniqueVisitors} unique
                            </strong>
                          </div>
                          <div className="analytics-mcard__cell">
                            <span>Top City</span>
                            <strong>{row.topLocations[0] || "—"}</strong>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* TAB 4: LOCATIONS & SYSTEMS */}
          {subTab === "geoSystems" && (
            <div className="analytics-two-panels">
              <article className="analytics-card">
                <div className="analytics-card__head">
                  <div>
                    <h3>
                      Visitor Cities &amp; Regions{" "}
                      <abbr
                        className="analytics-approx-tag"
                        title="City and PIN estimates come from public IP routing; carrier networks can map nearby regions"
                      >
                        IP approx.
                      </abbr>
                    </h3>
                    <p>Click any city to filter matching visits</p>
                  </div>
                  <span className="leads-count-pill">
                    {filteredLocations.length} locations
                  </span>
                </div>

                {filteredLocations.length === 0 ? (
                  <div className="leads-empty">No visitor locations recorded yet.</div>
                ) : (
                  <>
                    <div className="analytics-table-scroll">
                      <table className="analytics-table" style={{ minWidth: "560px" }}>
                        <thead>
                          <tr>
                            <th>Location</th>
                            <th>Visits</th>
                            <th>Unique</th>
                            <th>Top Page</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredLocations.map((loc) => (
                            <tr
                              key={loc.locationLabel}
                              onClick={() =>
                                jumpToLogsWithFilter({
                                  location: loc.locationLabel,
                                })
                              }
                            >
                              <td>
                                <strong>{loc.locationLabel}</strong>
                                <span className="analytics-sub">
                                  {loc.postalCode ? `PIN ${loc.postalCode} · ` : ""}
                                  IP approx. · Repeats: {loc.repeatVisits}
                                </span>
                              </td>
                              <td>
                                <strong>{loc.totalVisits.toLocaleString()}</strong>
                              </td>
                              <td>{loc.uniqueVisitors.toLocaleString()}</td>
                              <td>
                                <span className="analytics-route-pill">
                                  {loc.topPath}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="analytics-mobile-list" style={{ padding: "0.95rem" }}>
                      {filteredLocations.map((loc) => (
                        <article
                          key={loc.locationLabel}
                          className="analytics-mcard"
                          onClick={() =>
                            jumpToLogsWithFilter({
                              location: loc.locationLabel,
                            })
                          }
                        >
                          <strong>{loc.locationLabel}</strong>
                          <span className="analytics-sub">
                            {loc.totalVisits} visits · {loc.uniqueVisitors} unique · Top{" "}
                            {loc.topPath}
                          </span>
                        </article>
                      ))}
                    </div>
                  </>
                )}
              </article>

              <article className="analytics-card">
                <div className="analytics-card__head">
                  <div>
                    <h3>System Names &amp; Devices</h3>
                    <p>Click any system to view its IP &amp; city sessions</p>
                  </div>
                  <span className="leads-count-pill">
                    {filteredSystems.length} systems
                  </span>
                </div>

                {filteredSystems.length === 0 ? (
                  <div className="leads-empty">No system telemetry recorded yet.</div>
                ) : (
                  <>
                    <div className="analytics-table-scroll">
                      <table className="analytics-table" style={{ minWidth: "560px" }}>
                        <thead>
                          <tr>
                            <th>System Name</th>
                            <th>Device</th>
                            <th>Visits</th>
                            <th>Top City</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredSystems.map((sys) => (
                            <tr
                              key={sys.systemName}
                              onClick={() =>
                                jumpToLogsWithFilter({ system: sys.systemName })
                              }
                            >
                              <td>
                                <span className="analytics-system-tag">
                                  {sys.systemName}
                                </span>
                                <span className="analytics-sub">
                                  Browser: {sys.topBrowser}
                                </span>
                              </td>
                              <td>{sys.deviceType}</td>
                              <td>
                                <strong>{sys.totalVisits.toLocaleString()}</strong>
                              </td>
                              <td>{sys.topLocation}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="analytics-mobile-list" style={{ padding: "0.95rem" }}>
                      {filteredSystems.map((sys) => (
                        <article
                          key={sys.systemName}
                          className="analytics-mcard"
                          onClick={() =>
                            jumpToLogsWithFilter({ system: sys.systemName })
                          }
                        >
                          <span className="analytics-system-tag">{sys.systemName}</span>
                          <span className="analytics-sub">
                            {sys.totalVisits} visits · {sys.deviceType} ·{" "}
                            {sys.topLocation}
                          </span>
                        </article>
                      ))}
                    </div>
                  </>
                )}
              </article>
            </div>
          )}
        </div>
      </section>

      {/* VISITOR SESSION INSPECTION DRAWER */}
      {inspectedVisit &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="leads-drawer-backdrop"
            role="presentation"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setInspectedVisit(null);
            }}
          >
            <aside
              className="leads-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Visitor session telemetry"
            >
              <div className="leads-drawer__head">
                <div>
                  <span className="analytics-route-pill">{inspectedVisit.path}</span>
                  <h2>{inspectedVisit.systemName}</h2>
                  <p>
                    {inspectedVisit.locationLabel} ·{" "}
                    {formatDateTime(inspectedVisit.visitedAt).date}{" "}
                    {formatDateTime(inspectedVisit.visitedAt).time}
                  </p>
                </div>
                <button
                  type="button"
                  className="leads-drawer__close"
                  aria-label="Close visitor telemetry"
                  onClick={() => setInspectedVisit(null)}
                >
                  ×
                </button>
              </div>

              <div className="leads-drawer__body">
                <div className="leads-drawer__quick">
                    <a
                    href="#filter-ip"
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedIp(inspectedVisit.ipAddress);
                      onSubTabChange("logs");
                      setInspectedVisit(null);
                    }}
                  >
                    Filter Same IP
                  </a>
                  <a
                    href="#filter-city"
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedLocation(inspectedVisit.locationLabel);
                      onSubTabChange("logs");
                      setInspectedVisit(null);
                    }}
                  >
                    Filter Same City
                  </a>
                  <a
                    href="#filter-system"
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedSystem(inspectedVisit.systemName);
                      onSubTabChange("logs");
                      setInspectedVisit(null);
                    }}
                  >
                    Filter Same System
                  </a>
                </div>

                <dl className="leads-drawer__dl">
                  <div>
                    <dt>Traffic Classification</dt>
                    <dd>
                      {inspectedVisit.isBot
                        ? formatBotBadge(inspectedVisit.botReason)
                        : "Real Human Visitor"}
                    </dd>
                  </div>
                  <div>
                    <dt>IP Address</dt>
                    <dd>{inspectedVisit.ipAddress}</dd>
                  </div>
                  <div>
                    <dt>ISP / Network</dt>
                    <dd>{inspectedVisit.isp || "—"}</dd>
                  </div>
                  <div>
                    <dt>City / Region (IP Approx.)</dt>
                    <dd>{inspectedVisit.locationLabel}</dd>
                  </div>
                  <div>
                    <dt>Approx. PIN &amp; Source</dt>
                    <dd>
                      {inspectedVisit.postalCode || "—"} ({inspectedVisit.locationSource} · IP approx.)
                    </dd>
                  </div>
                  {inspectedVisit.latitude != null &&
                    inspectedVisit.longitude != null && (
                      <div>
                        <dt>Coordinates</dt>
                        <dd>
                          {inspectedVisit.latitude}, {inspectedVisit.longitude}
                        </dd>
                      </div>
                    )}
                  <div>
                    <dt>Timezone</dt>
                    <dd>{inspectedVisit.timezone || "—"}</dd>
                  </div>
                  <div>
                    <dt>System Name</dt>
                    <dd>{inspectedVisit.systemName}</dd>
                  </div>
                  <div>
                    <dt>OS &amp; Architecture</dt>
                    <dd>
                      {[
                        inspectedVisit.os,
                        inspectedVisit.osVersion,
                        inspectedVisit.architecture,
                      ]
                        .filter(Boolean)
                        .join(" · ") || "—"}
                    </dd>
                  </div>
                  <div>
                    <dt>Hardware Hints</dt>
                    <dd>
                      {[
                        inspectedVisit.cpuCores ? `${inspectedVisit.cpuCores} CPU cores` : "",
                        inspectedVisit.memoryGb ? `${inspectedVisit.memoryGb} GB RAM` : "",
                        inspectedVisit.screen ? `Screen ${inspectedVisit.screen}` : "",
                      ]
                        .filter(Boolean)
                        .join(" · ") || "—"}
                    </dd>
                  </div>
                  <div>
                    <dt>Browser</dt>
                    <dd>{inspectedVisit.browserLabel}</dd>
                  </div>
                  <div>
                    <dt>Visit Count &amp; Referrer</dt>
                    <dd>
                      Visit #{inspectedVisit.visitNumber} (Page #{inspectedVisit.pageVisitNumber}) · Referrer:{" "}
                      {inspectedVisit.referrer || "Direct"}
                    </dd>
                  </div>
                  <div>
                    <dt>Visitor ID</dt>
                    <dd>{inspectedVisit.visitorId || "—"}</dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>,
          document.body
        )}
    </div>
  );
}
