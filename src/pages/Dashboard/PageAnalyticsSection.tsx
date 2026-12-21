import { useMemo, useState } from "react";
import type { AdminAnalyticsDashboardData } from "../../services/visitAnalyticsApi";

interface PageAnalyticsSectionProps {
  analytics: AdminAnalyticsDashboardData;
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
}

function formatDateTime(iso?: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function PageAnalyticsSection({
  analytics,
  loading,
  error,
  onRefresh,
}: PageAnalyticsSectionProps) {
  const [search, setSearch] = useState("");
  const [selectedPath, setSelectedPath] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedBrowser, setSelectedBrowser] = useState("");
  const [repeatOnly, setRepeatOnly] = useState(false);

  const normalizedSearch = search.trim().toLowerCase();

  const filteredPages = useMemo(() => {
    if (!normalizedSearch) return analytics.pages;
    return analytics.pages.filter(
      (p) =>
        p.path.toLowerCase().includes(normalizedSearch) ||
        p.pageTitle.toLowerCase().includes(normalizedSearch) ||
        p.topBrowsers.some((b) => b.toLowerCase().includes(normalizedSearch)) ||
        p.topLocations.some((l) => l.toLowerCase().includes(normalizedSearch))
    );
  }, [analytics.pages, normalizedSearch]);

  const filteredLocations = useMemo(() => {
    if (!normalizedSearch) return analytics.locations;
    return analytics.locations.filter(
      (loc) =>
        loc.locationLabel.toLowerCase().includes(normalizedSearch) ||
        loc.city.toLowerCase().includes(normalizedSearch) ||
        loc.country.toLowerCase().includes(normalizedSearch) ||
        loc.topPath.toLowerCase().includes(normalizedSearch) ||
        loc.topBrowsers.some((b) => b.toLowerCase().includes(normalizedSearch))
    );
  }, [analytics.locations, normalizedSearch]);

  const filteredBrowsers = useMemo(() => {
    if (!normalizedSearch) return analytics.browsers;
    return analytics.browsers.filter(
      (b) =>
        b.browserLabel.toLowerCase().includes(normalizedSearch) ||
        b.browser.toLowerCase().includes(normalizedSearch) ||
        b.os.toLowerCase().includes(normalizedSearch) ||
        b.topLocation.toLowerCase().includes(normalizedSearch)
    );
  }, [analytics.browsers, normalizedSearch]);

  const filteredRecent = useMemo(() => {
    return analytics.recentVisits.filter((visit) => {
      if (selectedPath && visit.path !== selectedPath) return false;
      if (selectedLocation && visit.locationLabel !== selectedLocation) return false;
      if (selectedBrowser && visit.browserLabel !== selectedBrowser) return false;
      if (repeatOnly && !visit.isRepeat && !visit.isPageRepeat) return false;
      if (!normalizedSearch) return true;
      return (
        visit.path.toLowerCase().includes(normalizedSearch) ||
        visit.pageTitle.toLowerCase().includes(normalizedSearch) ||
        visit.browserLabel.toLowerCase().includes(normalizedSearch) ||
        visit.browser.toLowerCase().includes(normalizedSearch) ||
        visit.locationLabel.toLowerCase().includes(normalizedSearch) ||
        visit.timezone.toLowerCase().includes(normalizedSearch)
      );
    });
  }, [
    analytics.recentVisits,
    normalizedSearch,
    repeatOnly,
    selectedBrowser,
    selectedLocation,
    selectedPath,
  ]);

  return (
    <div className="leads-analytics-wrap">
      {analytics.sourceMode === "empty" && (
        <div className="leads-alert leads-alert--info" role="status">
          <span>
            Connect <code>/api/v1/analytics/*</code> on <strong>https://api.jervix.com</strong> to populate live production page counts, browser breakdown, repeat counts, and visitor locations (localhost visits are automatically excluded).
          </span>
        </div>
      )}

      {error && (
        <div className="leads-alert" role="alert">
          <span>{error}</span>
          <button type="button" className="leads-btn leads-btn--ghost" onClick={onRefresh}>
            Retry
          </button>
        </div>
      )}

      <section className="leads-dash__kpis" aria-label="Traffic overview">
        <article className="leads-kpi">
          <div className="leads-kpi__head">
            <span>Total Page Visits</span>
          </div>
          <strong>{analytics.summary.totalVisits.toLocaleString()}</strong>
          <small>Tracked across {analytics.pages.length} live routes (excluding localhost)</small>
        </article>

        <article className="leads-kpi leads-kpi--blue">
          <div className="leads-kpi__head">
            <span>Unique Visitors</span>
          </div>
          <strong>{analytics.summary.uniqueVisitors.toLocaleString()}</strong>
          <small>Top browser: {analytics.summary.topBrowser}</small>
        </article>

        <article className="leads-kpi leads-kpi--amber">
          <div className="leads-kpi__head">
            <span>Repeated Visits</span>
          </div>
          <strong>{analytics.summary.repeatVisits.toLocaleString()}</strong>
          <small>{analytics.summary.repeatRate}% repeat visit share</small>
        </article>

        <article className="leads-kpi leads-kpi--green">
          <div className="leads-kpi__head">
            <span>Top Location &amp; Page</span>
          </div>
          <strong className="leads-kpi__text-val">{analytics.summary.topLocation}</strong>
          <small>Top page: {analytics.summary.topPage}</small>
        </article>
      </section>

      <section className="leads-panel">
        <div className="leads-toolbar">
          <div className="leads-search" style={{ flex: "1 1 280px" }}>
            <input
              type="search"
              placeholder="Search route (/services, /hospitality), browser (Chrome, Safari), or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="leads-analytics-controls">
            {selectedPath && (
              <button
                type="button"
                className="leads-btn leads-btn--ghost"
                onClick={() => setSelectedPath("")}
              >
                Route: {selectedPath} ✕
              </button>
            )}
            {selectedLocation && (
              <button
                type="button"
                className="leads-btn leads-btn--ghost"
                onClick={() => setSelectedLocation("")}
              >
                Location: {selectedLocation} ✕
              </button>
            )}
            {selectedBrowser && (
              <button
                type="button"
                className="leads-btn leads-btn--ghost"
                onClick={() => setSelectedBrowser("")}
              >
                Browser: {selectedBrowser} ✕
              </button>
            )}
            <label className="leads-check-pill">
              <input
                type="checkbox"
                checked={repeatOnly}
                onChange={(e) => setRepeatOnly(e.target.checked)}
              />
              <span>Repeated visits only</span>
            </label>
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

        {/* EVERY PAGE VISITS BREAKDOWN (WITH BROWSER, LOCATION & REPEAT) */}
        <div className="leads-analytics-grid">
          <div className="leads-analytics-card">
            <div className="leads-analytics-card__head">
              <div>
                <h3>Visits by Page (Browser, Location &amp; Repeat Details)</h3>
                <p>Click any page row to filter individual visits below</p>
              </div>
              <span className="leads-count-pill">{filteredPages.length} pages</span>
            </div>

            {filteredPages.length === 0 ? (
              <div className="leads-empty">No production page visits recorded yet.</div>
            ) : (
              <div className="leads-table-wrap">
                <table className="leads-table">
                  <thead>
                    <tr>
                      <th>Page Route</th>
                      <th>Total Visits</th>
                      <th>Unique</th>
                      <th>Repeated Visits</th>
                      <th>Browsers</th>
                      <th>Locations</th>
                      <th>Last Visit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPages.map((row) => {
                      const repeatPct =
                        row.totalVisits > 0 ? Math.round((row.repeatVisits / row.totalVisits) * 100) : 0;
                      const isSelected = selectedPath === row.path;
                      return (
                        <tr
                          key={row.path}
                          className={isSelected ? "is-selected" : ""}
                          style={{ cursor: "pointer" }}
                          onClick={() => setSelectedPath(isSelected ? "" : row.path)}
                        >
                          <td>
                            <strong className="leads-route-tag">{row.path}</strong>
                            <small>{row.pageTitle}</small>
                          </td>
                          <td>
                            <strong>{row.totalVisits.toLocaleString()}</strong>
                          </td>
                          <td>{row.uniqueVisitors.toLocaleString()}</td>
                          <td>
                            <span className="leads-repeat-pill">
                              {row.repeatVisits.toLocaleString()} ({repeatPct}%)
                            </span>
                          </td>
                          <td>
                            <span>{row.topBrowsers.join(", ") || "—"}</span>
                          </td>
                          <td>
                            <span>{row.topLocations.join(", ") || "—"}</span>
                          </td>
                          <td>{formatDateTime(row.lastVisitedAt)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* VISITOR LOCATIONS BREAKDOWN */}
          <div className="leads-analytics-card">
            <div className="leads-analytics-card__head">
              <div>
                <h3>Visitor Locations</h3>
                <p>Click a location to inspect its traffic, repeat visits &amp; browsers</p>
              </div>
              <span className="leads-count-pill">{filteredLocations.length} locations</span>
            </div>

            {filteredLocations.length === 0 ? (
              <div className="leads-empty">No visitor locations recorded yet.</div>
            ) : (
              <div className="leads-table-wrap">
                <table className="leads-table">
                  <thead>
                    <tr>
                      <th>Location</th>
                      <th>Total Visits</th>
                      <th>Unique</th>
                      <th>Repeated Visits</th>
                      <th>Browsers</th>
                      <th>Top Page</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredLocations.map((loc) => {
                      const isSelected = selectedLocation === loc.locationLabel;
                      return (
                        <tr
                          key={loc.locationLabel}
                          className={isSelected ? "is-selected" : ""}
                          style={{ cursor: "pointer" }}
                          onClick={() =>
                            setSelectedLocation(isSelected ? "" : loc.locationLabel)
                          }
                        >
                          <td>
                            <strong>{loc.locationLabel}</strong>
                            <small>Last active: {formatDateTime(loc.lastVisitedAt)}</small>
                          </td>
                          <td>
                            <strong>{loc.totalVisits.toLocaleString()}</strong>
                          </td>
                          <td>{loc.uniqueVisitors.toLocaleString()}</td>
                          <td>
                            <span className="leads-repeat-pill">{loc.repeatVisits.toLocaleString()}</span>
                          </td>
                          <td>{loc.topBrowsers.join(", ") || "—"}</td>
                          <td>
                            <code className="leads-route-tag">{loc.topPath}</code>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* BROWSER & DEVICE BREAKDOWN */}
          <div className="leads-analytics-card">
            <div className="leads-analytics-card__head">
              <div>
                <h3>Browsers &amp; Devices</h3>
                <p>Click a browser row to filter matching visits below</p>
              </div>
              <span className="leads-count-pill">{filteredBrowsers.length} browsers</span>
            </div>

            {filteredBrowsers.length === 0 ? (
              <div className="leads-empty">No browser telemetry recorded yet.</div>
            ) : (
              <div className="leads-table-wrap">
                <table className="leads-table">
                  <thead>
                    <tr>
                      <th>Browser &amp; OS</th>
                      <th>Device Type</th>
                      <th>Total Visits</th>
                      <th>Unique</th>
                      <th>Repeated Visits</th>
                      <th>Top Location</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBrowsers.map((b) => {
                      const isSelected = selectedBrowser === b.browserLabel;
                      return (
                        <tr
                          key={b.browserLabel}
                          className={isSelected ? "is-selected" : ""}
                          style={{ cursor: "pointer" }}
                          onClick={() =>
                            setSelectedBrowser(isSelected ? "" : b.browserLabel)
                          }
                        >
                          <td>
                            <strong>{b.browser}</strong>
                            <small>{b.os}</small>
                          </td>
                          <td>{b.deviceType}</td>
                          <td>
                            <strong>{b.totalVisits.toLocaleString()}</strong>
                          </td>
                          <td>{b.uniqueVisitors.toLocaleString()}</td>
                          <td>
                            <span className="leads-repeat-pill">{b.repeatVisits.toLocaleString()}</span>
                          </td>
                          <td>{b.topLocation}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* EVERY INDIVIDUAL VISIT COUNT LOG */}
        <div className="leads-analytics-card">
          <div className="leads-analytics-card__head">
            <div>
              <h3>Every Visit Log {selectedPath ? `· ${selectedPath}` : ""}</h3>
              <p>Every recorded page view with browser, OS, geography, and repeat count details</p>
            </div>
            <span className="leads-count-pill">{filteredRecent.length} visits</span>
          </div>

          {filteredRecent.length === 0 ? (
            <div className="leads-empty">No visit logs match the active filters.</div>
          ) : (
            <div className="leads-table-wrap">
              <table className="leads-table">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Page</th>
                    <th>Browser &amp; Device</th>
                    <th>Location</th>
                    <th>Repeat Details</th>
                    <th>Referrer</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecent.slice(0, 100).map((visit) => (
                    <tr key={visit._id}>
                      <td>{formatDateTime(visit.visitedAt)}</td>
                      <td>
                        <strong className="leads-route-tag">{visit.path}</strong>
                        <small>{visit.pageTitle}</small>
                      </td>
                      <td>
                        <strong>{visit.browser}</strong>
                        <small>
                          {visit.os} · {visit.deviceType}
                          {visit.screen ? ` (${visit.screen})` : ""}
                        </small>
                      </td>
                      <td>
                        <strong>{visit.locationLabel}</strong>
                        <small>{visit.timezone || "—"}</small>
                      </td>
                      <td>
                        <span
                          className={`leads-visit-badge ${
                            visit.isPageRepeat || visit.isRepeat ? "is-repeat" : "is-new"
                          }`}
                        >
                          {visit.isPageRepeat
                            ? `Repeated Page Visit · #${visit.pageVisitNumber}`
                            : visit.isRepeat
                              ? `Returning Visitor · #${visit.visitNumber}`
                              : "First Visit · #1"}
                        </span>
                      </td>
                      <td>{visit.referrer || "Direct"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
