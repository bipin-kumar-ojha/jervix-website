import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import SeoHead from "../../components/SEO/SeoHead";
import { siteUrl } from "../../data/services";
import {
  ALLOWED_ADMIN_EMAIL,
  AUTH_CHANGE_EVENT,
  deleteWebsiteLead,
  getAdminSession,
  getWebsiteLeadById,
  getWebsiteLeads,
  logoutAdmin,
  updateWebsiteLead,
  type AdminSession,
  type LeadStatus,
  type WebsiteLead,
} from "../../services/leadsApi";
import {
  getOrganizations,
  type OrganizationRecord,
} from "../../services/organizationsApi";
import {
  getDemoRequests,
  updateDemoRequestStatus,
  type DemoRequestPagination,
  type DemoRequestRecord,
  type DemoRequestStatus,
} from "../../services/demoRequestsApi";
import {
  deleteProductLead,
  getProductLeads,
  updateProductLeadStatus,
  type ProductLead,
  type ProductLeadStatus,
} from "../../services/productLeadsApi";
import OrganizationsSection from "./OrganizationsSection";
import DemoRequestsSection from "./DemoRequestsSection";
import ProductLeadsSection from "./ProductLeadsSection";
import PageAnalyticsSection from "./PageAnalyticsSection";
import {
  getAdminAnalyticsDashboard,
  type AdminAnalyticsDashboardData,
  type AnalyticsSummaryMetrics,
  type TrafficTypeCounts,
  type VisitorTrafficType,
} from "../../services/visitAnalyticsApi";
import "./LeadsDashboardPage.scss";

type DashboardSection =
  | "leads"
  | "productLeads"
  | "demoRequests"
  | "organizations"
  | "analytics";

type AnalyticsSubView = "overview" | "logs" | "pages" | "geoSystems";

const VALID_SECTIONS: DashboardSection[] = [
  "leads",
  "productLeads",
  "demoRequests",
  "organizations",
  "analytics",
];

const VALID_TRAFFIC_TYPES: VisitorTrafficType[] = ["humans", "bots", "all"];
const VALID_ANALYTICS_VIEWS: AnalyticsSubView[] = ["overview", "logs", "pages", "geoSystems"];

const STATUS_OPTIONS: Array<{ value: LeadStatus | ""; label: string }> = [
  { value: "", label: "All leads" },
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "converted", label: "Converted" },
  { value: "closed", label: "Closed" },
];

const STATUS_LABELS: Record<LeadStatus, string> = {
  new: "New",
  contacted: "Contacted",
  converted: "Converted",
  closed: "Closed",
};

function getLeadName(lead: WebsiteLead): string {
  return lead.name || lead.yourName || "Unnamed Lead";
}

function getLeadOrg(lead: WebsiteLead): string {
  return (
    lead.organizationName ||
    lead.organisationName ||
    lead.companyName ||
    lead.productName ||
    "—"
  );
}

function formatDate(iso?: string): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatDateTime(iso?: string): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function buildWhatsAppDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

function getLeadInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "LD";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ""}${parts[1][0] || ""}`.toUpperCase();
}

export default function LeadsDashboardPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialTrafficType = VALID_TRAFFIC_TYPES.includes(
    searchParams.get("type") as VisitorTrafficType
  )
    ? (searchParams.get("type") as VisitorTrafficType)
    : "humans";
  const initialAnalyticsView = VALID_ANALYTICS_VIEWS.includes(
    searchParams.get("view") as AnalyticsSubView
  )
    ? (searchParams.get("view") as AnalyticsSubView)
    : "overview";
  const rawTab = searchParams.get("tab") as DashboardSection | null;
  const initialSection: DashboardSection =
    rawTab && VALID_SECTIONS.includes(rawTab)
      ? rawTab
      : searchParams.has("type") || searchParams.has("view")
        ? "analytics"
        : "leads";

  const [session, setSession] = useState<AdminSession | null>(() => getAdminSession());
  const [activeSection, setActiveSection] = useState<DashboardSection>(initialSection);

  const [leads, setLeads] = useState<WebsiteLead[]>([]);
  const [totalLeads, setTotalLeads] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [statusFilter, setStatusFilter] = useState<LeadStatus | "">("");
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [organizations, setOrganizations] = useState<OrganizationRecord[]>([]);
  const [orgsLoading, setOrgsLoading] = useState(true);
  const [orgsError, setOrgsError] = useState<string | null>(null);
  const [orgsEndpointUsed, setOrgsEndpointUsed] = useState<string | null>(null);
  const [orgsSingleFallback, setOrgsSingleFallback] = useState(false);

  const [demoRequests, setDemoRequests] = useState<DemoRequestRecord[]>([]);
  const [demoPagination, setDemoPagination] = useState<DemoRequestPagination>({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 1,
  });
  const [demoPage, setDemoPage] = useState(1);
  const [demoLimit, setDemoLimit] = useState(20);
  const [demoStatusFilter, setDemoStatusFilter] = useState<DemoRequestStatus | "">("");
  const [demoSourceFilter, setDemoSourceFilter] = useState("");
  const [demoSearchInput, setDemoSearchInput] = useState("");
  const [debouncedDemoSearch, setDebouncedDemoSearch] = useState("");
  const [demoLoading, setDemoLoading] = useState(true);
  const [demoError, setDemoError] = useState<string | null>(null);
  const [demoBanner, setDemoBanner] = useState<string | null>(null);
  const [demoUpdatingId, setDemoUpdatingId] = useState<string | null>(null);

  const [productLeads, setProductLeads] = useState<ProductLead[]>([]);
  const [productLeadsTotal, setProductLeadsTotal] = useState(0);
  const [productLeadStatusFilter, setProductLeadStatusFilter] = useState<ProductLeadStatus | "">("");
  const [productFilter, setProductFilter] = useState("");
  const [enquiryTypeFilter, setEnquiryTypeFilter] = useState("");
  const [productLeadSearchInput, setProductLeadSearchInput] = useState("");
  const [debouncedProductLeadSearch, setDebouncedProductLeadSearch] = useState("");
  const [productLeadsLoading, setProductLeadsLoading] = useState(true);
  const [productLeadsError, setProductLeadsError] = useState<string | null>(null);
  const [productLeadsBanner, setProductLeadsBanner] = useState<string | null>(null);
  const [productLeadUpdatingId, setProductLeadUpdatingId] = useState<string | null>(null);
  const [productLeadDeletingId, setProductLeadDeletingId] = useState<string | null>(null);

  const [analyticsData, setAnalyticsData] = useState<AdminAnalyticsDashboardData>({
    summary: {
      totalVisits: 0,
      uniqueVisitors: 0,
      repeatVisits: 0,
      repeatRate: 0,
      filteredBots: 0,
      topPage: "/",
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
    sourceMode: "live",
    endpointUsed: null,
  });
  const [analyticsDays, setAnalyticsDays] = useState("all");
  const [analyticsTrafficType, setAnalyticsTrafficType] =
    useState<VisitorTrafficType>(initialTrafficType);
  const [analyticsSubView, setAnalyticsSubView] =
    useState<AnalyticsSubView>(initialAnalyticsView);
  const [humanAnalyticsSnapshot, setHumanAnalyticsSnapshot] = useState<{
    summary: AnalyticsSummaryMetrics;
    pageCount: number;
    locationCount: number;
  } | null>(null);
  const [trafficCounts, setTrafficCounts] = useState<TrafficTypeCounts | undefined>(undefined);
  const humanSnapshotDaysRef = useRef<string | null>(null);
  const [analyticsLoading, setAnalyticsLoading] = useState(true);
  const [analyticsError, setAnalyticsError] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [bannerMessage, setBannerMessage] = useState<string | null>(null);

  const [selectedLead, setSelectedLead] = useState<WebsiteLead | null>(null);
  const [drawerLoading, setDrawerLoading] = useState(false);
  const [savingLead, setSavingLead] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [editStatus, setEditStatus] = useState<LeadStatus>("new");
  const [editService, setEditService] = useState("");
  const [editSize, setEditSize] = useState("");
  const [editBrief, setEditBrief] = useState("");

  useEffect(() => {
    const syncSession = () => {
      setSession(getAdminSession());
    };
    window.addEventListener(AUTH_CHANGE_EVENT, syncSession);
    window.addEventListener("storage", syncSession);
    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, syncSession);
      window.removeEventListener("storage", syncSession);
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 320);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedDemoSearch(demoSearchInput.trim());
      setDemoPage(1);
    }, 320);
    return () => window.clearTimeout(timer);
  }, [demoSearchInput]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedProductLeadSearch(productLeadSearchInput.trim());
    }, 320);
    return () => window.clearTimeout(timer);
  }, [productLeadSearchInput]);

  const fetchLeads = useCallback(async () => {
    if (!getAdminSession()) return;
    setLoading(true);
    setError(null);

    try {
      const result = await getWebsiteLeads({
        status: statusFilter,
        search: debouncedSearch,
        page,
        limit,
      });
      setLeads(result.leads);
      setTotalLeads(result.pagination.total);
      setTotalPages(result.pagination.totalPages);
    } catch (err) {
      const nextSession = getAdminSession();
      if (!nextSession) {
        setSession(null);
        navigate("/login", { replace: true });
        return;
      }
      setError(err instanceof Error ? err.message : "Failed to load website leads.");
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, limit, navigate, page, statusFilter]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const fetchOrganizations = useCallback(async () => {
    if (!getAdminSession()) return;
    setOrgsLoading(true);
    setOrgsError(null);

    try {
      const result = await getOrganizations();
      setOrganizations(result.organizations);
      setOrgsEndpointUsed(result.endpointUsed);
      setOrgsSingleFallback(result.isSingleScopeFallback);
    } catch (err) {
      const nextSession = getAdminSession();
      if (!nextSession) {
        setSession(null);
        navigate("/login", { replace: true });
        return;
      }
      setOrgsError(err instanceof Error ? err.message : "Failed to load organizations.");
    } finally {
      setOrgsLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    fetchOrganizations();
  }, [fetchOrganizations]);

  const fetchAnalytics = useCallback(async () => {
    if (!getAdminSession()) return;
    setAnalyticsLoading(true);
    setAnalyticsError(null);
    try {
      const shouldFetchHumanBaseline =
        analyticsTrafficType !== "humans" &&
        humanSnapshotDaysRef.current !== analyticsDays;

      const [result, humanBaseline] = await Promise.all([
        getAdminAnalyticsDashboard({
          days: analyticsDays,
          type: analyticsTrafficType,
        }),
        shouldFetchHumanBaseline
          ? getAdminAnalyticsDashboard({
              days: analyticsDays,
              type: "humans",
            }).catch(() => null)
          : Promise.resolve(null),
      ]);

      setAnalyticsData(result);
      if (result.counts) {
        setTrafficCounts((prev) => ({
          humans: result.counts?.humans ?? prev?.humans,
          bots: result.counts?.bots ?? prev?.bots,
          all: result.counts?.all ?? prev?.all,
        }));
      }

      if (analyticsTrafficType === "humans") {
        humanSnapshotDaysRef.current = analyticsDays;
        setHumanAnalyticsSnapshot({
          summary: result.summary,
          pageCount: result.pages.length,
          locationCount: result.locations.length,
        });
      } else if (humanBaseline) {
        humanSnapshotDaysRef.current = analyticsDays;
        setHumanAnalyticsSnapshot({
          summary: humanBaseline.summary,
          pageCount: humanBaseline.pages.length,
          locationCount: humanBaseline.locations.length,
        });
        if (humanBaseline.counts) {
          setTrafficCounts((prev) => ({
            humans: humanBaseline.counts?.humans ?? prev?.humans,
            bots: humanBaseline.counts?.bots ?? prev?.bots,
            all: humanBaseline.counts?.all ?? prev?.all,
          }));
        }
      }
    } catch (err) {
      const nextSession = getAdminSession();
      if (!nextSession) {
        setSession(null);
        navigate("/login", { replace: true });
        return;
      }
      setAnalyticsError(err instanceof Error ? err.message : "Failed to load traffic analytics.");
    } finally {
      setAnalyticsLoading(false);
    }
  }, [analyticsDays, analyticsTrafficType, navigate]);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  useEffect(() => {
    const next = new URLSearchParams(searchParams);
    if (activeSection === "analytics") {
      next.set("tab", "analytics");
      next.set("type", analyticsTrafficType);
      next.set("view", analyticsSubView);
    } else {
      next.set("tab", activeSection);
      next.delete("type");
      next.delete("view");
    }
    if (next.toString() !== searchParams.toString()) {
      setSearchParams(next, { replace: true });
    }
  }, [activeSection, analyticsSubView, analyticsTrafficType, searchParams, setSearchParams]);

  const fetchDemoRequests = useCallback(async () => {
    if (!getAdminSession()) return;
    setDemoLoading(true);
    setDemoError(null);

    try {
      const result = await getDemoRequests({
        status: demoStatusFilter,
        source: demoSourceFilter,
        search: debouncedDemoSearch,
        page: demoPage,
        limit: demoLimit,
      });
      setDemoRequests(result.demoRequests);
      setDemoPagination(result.pagination);
    } catch (err) {
      const nextSession = getAdminSession();
      if (!nextSession) {
        setSession(null);
        navigate("/login", { replace: true });
        return;
      }
      setDemoError(
        err instanceof Error ? err.message : "Failed to load website demo requests."
      );
    } finally {
      setDemoLoading(false);
    }
  }, [debouncedDemoSearch, demoLimit, demoPage, demoSourceFilter, demoStatusFilter, navigate]);

  useEffect(() => {
    fetchDemoRequests();
  }, [fetchDemoRequests]);

  const fetchProductLeads = useCallback(async () => {
    if (!getAdminSession()) return;
    setProductLeadsLoading(true);
    setProductLeadsError(null);

    try {
      const result = await getProductLeads({
        status: productLeadStatusFilter,
        productName: productFilter,
        enquiryType: enquiryTypeFilter,
        search: debouncedProductLeadSearch,
      });
      setProductLeads(result.productLeads);
      setProductLeadsTotal(result.total);
    } catch (err) {
      const nextSession = getAdminSession();
      if (!nextSession) {
        setSession(null);
        navigate("/login", { replace: true });
        return;
      }
      setProductLeadsError(
        err instanceof Error ? err.message : "Failed to load product enquiries."
      );
    } finally {
      setProductLeadsLoading(false);
    }
  }, [
    debouncedProductLeadSearch,
    enquiryTypeFilter,
    navigate,
    productFilter,
    productLeadStatusFilter,
  ]);

  useEffect(() => {
    fetchProductLeads();
  }, [fetchProductLeads]);

  const handleProductLeadStatusUpdate = async (
    lead: ProductLead,
    nextStatus: ProductLeadStatus
  ) => {
    setProductLeadUpdatingId(lead._id);
    setProductLeadsError(null);
    try {
      const updated = await updateProductLeadStatus(lead._id, nextStatus);
      setProductLeads((prev) =>
        prev.map((item) =>
          item._id === lead._id ? { ...item, ...updated, status: nextStatus } : item
        )
      );
      setProductLeadsBanner(`Product enquiry marked as ${STATUS_LABELS[nextStatus]}.`);
      window.setTimeout(() => setProductLeadsBanner(null), 2600);
    } catch (err) {
      if (!getAdminSession()) {
        navigate("/login", { replace: true });
        return;
      }
      setProductLeadsError(
        err instanceof Error ? err.message : "Could not update product enquiry status."
      );
    } finally {
      setProductLeadUpdatingId(null);
    }
  };

  const handleProductLeadDelete = async (id: string) => {
    setProductLeadDeletingId(id);
    setProductLeadsError(null);
    try {
      await deleteProductLead(id);
      setProductLeads((prev) => prev.filter((item) => item._id !== id));
      setProductLeadsTotal((prev) => Math.max(0, prev - 1));
      setProductLeadsBanner("Product enquiry deleted.");
      window.setTimeout(() => setProductLeadsBanner(null), 2600);
    } catch (err) {
      if (!getAdminSession()) {
        navigate("/login", { replace: true });
        return;
      }
      setProductLeadsError(
        err instanceof Error ? err.message : "Failed to delete product enquiry."
      );
    } finally {
      setProductLeadDeletingId(null);
    }
  };

  const handleDemoStatusUpdate = async (
    request: DemoRequestRecord,
    nextStatus: DemoRequestStatus
  ) => {
    setDemoUpdatingId(request._id);
    setDemoError(null);
    try {
      const updated = await updateDemoRequestStatus(request._id, nextStatus);
      setDemoRequests((prev) =>
        prev.map((item) =>
          item._id === request._id ? { ...item, ...updated, status: nextStatus } : item
        )
      );
      setDemoBanner("Demo request status updated.");
      window.setTimeout(() => setDemoBanner(null), 2600);
    } catch (err) {
      if (!getAdminSession()) {
        navigate("/login", { replace: true });
        return;
      }
      setDemoError(err instanceof Error ? err.message : "Could not update demo request status.");
    } finally {
      setDemoUpdatingId(null);
    }
  };

  useEffect(() => {
    if (!selectedLead) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedLead(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selectedLead]);

  const summaryCounts = useMemo(() => {
    const counts = { new: 0, contacted: 0, converted: 0, closed: 0 };
    leads.forEach((lead) => {
      if (lead.status in counts) {
        counts[lead.status] += 1;
      }
    });
    return counts;
  }, [leads]);

  if (!session || session.user.email !== ALLOWED_ADMIN_EMAIL) {
    return <Navigate to="/login" replace />;
  }

  const syncDrawerFields = (lead: WebsiteLead) => {
    setEditStatus(lead.status || "new");
    setEditService(lead.serviceInterest || "");
    setEditSize(lead.employeeSize || "");
    setEditBrief(lead.projectBrief || lead.message || "");
  };

  const handleOpenLead = async (lead: WebsiteLead) => {
    setSelectedLead(lead);
    syncDrawerFields(lead);
    setConfirmDeleteId(null);
    setDrawerLoading(true);

    try {
      const fresh = await getWebsiteLeadById(lead._id);
      setSelectedLead(fresh);
      syncDrawerFields(fresh);
    } catch (err) {
      if (!getAdminSession()) {
        navigate("/login", { replace: true });
        return;
      }
      setError(err instanceof Error ? err.message : "Unable to load full lead details.");
    } finally {
      setDrawerLoading(false);
    }
  };

  const handleInlineStatusChange = async (lead: WebsiteLead, nextStatus: LeadStatus) => {
    setUpdatingId(lead._id);
    setError(null);
    try {
      const updated = await updateWebsiteLead(lead._id, { status: nextStatus });
      setLeads((prev) =>
        prev.map((item) => (item._id === lead._id ? { ...item, ...updated, status: nextStatus } : item))
      );
      if (selectedLead?._id === lead._id) {
        setSelectedLead((prev) => (prev ? { ...prev, ...updated, status: nextStatus } : prev));
        setEditStatus(nextStatus);
      }
      setBannerMessage(`Lead marked as ${STATUS_LABELS[nextStatus]}.`);
      window.setTimeout(() => setBannerMessage(null), 2600);
    } catch (err) {
      if (!getAdminSession()) {
        navigate("/login", { replace: true });
        return;
      }
      setError(err instanceof Error ? err.message : "Could not update lead status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDrawerSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedLead) return;

    setSavingLead(true);
    setError(null);
    try {
      const updates: {
        status: LeadStatus;
        serviceInterest?: string;
        employeeSize?: string;
        projectBrief?: string;
      } = { status: editStatus };

      if (editService.trim()) updates.serviceInterest = editService.trim();
      if (editSize.trim()) updates.employeeSize = editSize.trim();
      if (editBrief.trim()) updates.projectBrief = editBrief.trim();

      const updated = await updateWebsiteLead(selectedLead._id, updates);
      const merged = { ...selectedLead, ...updated, ...updates };
      setSelectedLead(merged);
      setLeads((prev) => prev.map((item) => (item._id === merged._id ? merged : item)));
      setBannerMessage("Lead updated successfully.");
      window.setTimeout(() => setBannerMessage(null), 2600);
    } catch (err) {
      if (!getAdminSession()) {
        navigate("/login", { replace: true });
        return;
      }
      setError(err instanceof Error ? err.message : "Could not save lead updates.");
    } finally {
      setSavingLead(false);
    }
  };

  const handleDeleteLead = async (id: string) => {
    setDeletingId(id);
    setError(null);
    try {
      await deleteWebsiteLead(id);
      setLeads((prev) => prev.filter((item) => item._id !== id));
      setTotalLeads((prev) => Math.max(0, prev - 1));
      if (selectedLead?._id === id) {
        setSelectedLead(null);
      }
      setConfirmDeleteId(null);
      setBannerMessage("Lead deleted.");
      window.setTimeout(() => setBannerMessage(null), 2600);
    } catch (err) {
      if (!getAdminSession()) {
        navigate("/login", { replace: true });
        return;
      }
      setError(err instanceof Error ? err.message : "Failed to delete lead.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleLogout = async () => {
    await logoutAdmin();
    navigate("/login", { replace: true });
  };

  return (
    <main className="leads-dash">
      <SeoHead
        title="Admin Dashboard | Jervix Technologies"
        description="Private administrator dashboard for reviewing Jervix website leads and organizations."
        canonicalUrl={`${siteUrl}/dashboard`}
        ogImage={`${siteUrl}/assets/logo.png`}
        robots="noindex, nofollow"
      />

      <section className="leads-hero">
        <div className="leads-dash__shell">
          <header className="leads-dash__top">
            <div className="leads-hero__copy">
              <span className="leads-hero__pill">
                <span className="leads-hero__pill-dot" aria-hidden="true" />
                Admin Workspace
              </span>
              <h1>
                {activeSection === "leads" ? (
                  <>
                    Website <span>Leads</span>
                  </>
                ) : activeSection === "productLeads" ? (
                  <>
                    Product <span>Enquiries</span>
                  </>
                ) : activeSection === "demoRequests" ? (
                  <>
                    Website Demo <span>Requests</span>
                  </>
                ) : activeSection === "organizations" ? (
                  <>
                    Registered <span>Organizations</span>
                  </>
                ) : (
                  <>
                    Page Visits &amp; <span>Locations</span>
                  </>
                )}
              </h1>
              <p>
                {activeSection === "leads"
                  ? "Review incoming project, product, and career enquiries synced from "
                  : activeSection === "productLeads"
                    ? "Manage JervixOne, JervixMail, and suite product demo & pricing enquiries synced from "
                    : activeSection === "demoRequests"
                      ? "Track free business homepage bookings and UTM sources synced from "
                      : activeSection === "organizations"
                        ? "Inspect client organizations, subscription plans, and platform statuses from "
                        : "Monitor every page view, repeated visits, and visitor geography across "}
                <strong>https://api.jervix.com</strong>.
              </p>
            </div>

            <div className="leads-dash__user-bar">
              <span className="leads-dash__user-pill">
                <span className="leads-dash__dot" aria-hidden="true" />
                {session.user.email}
              </span>
              <Link to="/admin/partners" className="leads-btn leads-btn--hero-ghost">
                Partner Onboarding
              </Link>
              <button
                type="button"
                className="leads-btn leads-btn--hero-ghost"
                onClick={
                  activeSection === "leads"
                    ? fetchLeads
                    : activeSection === "productLeads"
                      ? fetchProductLeads
                      : activeSection === "demoRequests"
                        ? fetchDemoRequests
                        : activeSection === "organizations"
                          ? fetchOrganizations
                          : fetchAnalytics
                }
                disabled={
                  activeSection === "leads"
                    ? loading
                    : activeSection === "productLeads"
                      ? productLeadsLoading
                      : activeSection === "demoRequests"
                        ? demoLoading
                        : activeSection === "organizations"
                          ? orgsLoading
                          : analyticsLoading
                }
              >
                {(activeSection === "leads"
                  ? loading
                  : activeSection === "productLeads"
                    ? productLeadsLoading
                    : activeSection === "demoRequests"
                      ? demoLoading
                      : activeSection === "organizations"
                        ? orgsLoading
                        : analyticsLoading)
                  ? "Refreshing..."
                  : "Refresh"}
              </button>
              <button type="button" className="leads-btn leads-btn--hero-primary" onClick={handleLogout}>
                Log out
              </button>
            </div>
          </header>

          <nav className="leads-workspace-nav" aria-label="Dashboard sections">
            <button
              type="button"
              className={`leads-workspace-tab${activeSection === "leads" ? " is-active" : ""}`}
              onClick={() => setActiveSection("leads")}
            >
              <span>Website Leads</span>
              <span className="leads-workspace-count">{totalLeads}</span>
            </button>
            <button
              type="button"
              className={`leads-workspace-tab${activeSection === "productLeads" ? " is-active" : ""}`}
              onClick={() => setActiveSection("productLeads")}
            >
              <span>Product Enquiries</span>
              <span className="leads-workspace-count">{productLeadsTotal}</span>
            </button>
            <button
              type="button"
              className={`leads-workspace-tab${activeSection === "demoRequests" ? " is-active" : ""}`}
              onClick={() => setActiveSection("demoRequests")}
            >
              <span>Website Demo Requests</span>
              <span className="leads-workspace-count">{demoPagination.total}</span>
            </button>
            <button
              type="button"
              className={`leads-workspace-tab${activeSection === "organizations" ? " is-active" : ""}`}
              onClick={() => setActiveSection("organizations")}
            >
              <span>Organizations</span>
              <span className="leads-workspace-count">{organizations.length}</span>
            </button>
            <button
              type="button"
              className={`leads-workspace-tab${activeSection === "analytics" ? " is-active" : ""}`}
              onClick={() => setActiveSection("analytics")}
            >
              <span>Page Visits &amp; Locations</span>
              <span className="leads-workspace-count">
                {(humanAnalyticsSnapshot?.summary.totalVisits ?? analyticsData.summary.totalVisits)}
              </span>
            </button>
          </nav>
        </div>
      </section>

      <div className="leads-dash__shell leads-dash__body">
        {activeSection === "analytics" ? (
          <PageAnalyticsSection
            analytics={analyticsData}
            humanSummary={humanAnalyticsSnapshot?.summary ?? null}
            humanPageCount={humanAnalyticsSnapshot?.pageCount}
            humanLocationCount={humanAnalyticsSnapshot?.locationCount}
            trafficCounts={trafficCounts ?? analyticsData.counts}
            trafficType={analyticsTrafficType}
            subTab={analyticsSubView}
            days={analyticsDays}
            loading={analyticsLoading}
            error={analyticsError}
            onTrafficTypeChange={setAnalyticsTrafficType}
            onSubTabChange={setAnalyticsSubView}
            onDaysChange={setAnalyticsDays}
            onRefresh={fetchAnalytics}
          />
        ) : activeSection === "organizations" ? (
          <OrganizationsSection
            organizations={organizations}
            loading={orgsLoading}
            error={orgsError}
            endpointUsed={orgsEndpointUsed}
            isSingleScopeFallback={orgsSingleFallback}
            onRetry={fetchOrganizations}
          />
        ) : activeSection === "productLeads" ? (
          <ProductLeadsSection
            enquiries={productLeads}
            totalCount={productLeadsTotal}
            loading={productLeadsLoading}
            error={productLeadsError}
            bannerMessage={productLeadsBanner}
            statusFilter={productLeadStatusFilter}
            productFilter={productFilter}
            enquiryTypeFilter={enquiryTypeFilter}
            searchInput={productLeadSearchInput}
            updatingId={productLeadUpdatingId}
            deletingId={productLeadDeletingId}
            onStatusFilterChange={setProductLeadStatusFilter}
            onProductFilterChange={setProductFilter}
            onEnquiryTypeFilterChange={setEnquiryTypeFilter}
            onSearchChange={setProductLeadSearchInput}
            onStatusUpdate={handleProductLeadStatusUpdate}
            onDelete={handleProductLeadDelete}
            onRetry={fetchProductLeads}
          />
        ) : activeSection === "demoRequests" ? (
          <DemoRequestsSection
            requests={demoRequests}
            pagination={demoPagination}
            loading={demoLoading}
            error={demoError}
            bannerMessage={demoBanner}
            statusFilter={demoStatusFilter}
            sourceFilter={demoSourceFilter}
            searchInput={demoSearchInput}
            updatingId={demoUpdatingId}
            onStatusFilterChange={(next) => {
              setDemoStatusFilter(next);
              setDemoPage(1);
            }}
            onSourceFilterChange={(next) => {
              setDemoSourceFilter(next);
              setDemoPage(1);
            }}
            onSearchChange={setDemoSearchInput}
            onLimitChange={(next) => {
              setDemoLimit(next);
              setDemoPage(1);
            }}
            onPageChange={setDemoPage}
            onStatusUpdate={handleDemoStatusUpdate}
            onRetry={fetchDemoRequests}
          />
        ) : (
          <>
        <section className="leads-dash__kpis" aria-label="Leads overview">
          <article className="leads-kpi">
            <div className="leads-kpi__head">
              <span>Matching Total</span>
              <span className="leads-kpi__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87m-4-12a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
            </div>
            <strong>{totalLeads}</strong>
            <small>Across current query</small>
          </article>
          <article className="leads-kpi leads-kpi--blue">
            <div className="leads-kpi__head">
              <span>New (this page)</span>
              <span className="leads-kpi__icon leads-kpi__icon--blue" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M12 5v14m-7-7h14" />
                </svg>
              </span>
            </div>
            <strong>{summaryCounts.new}</strong>
            <small>Awaiting response</small>
          </article>
          <article className="leads-kpi leads-kpi--amber">
            <div className="leads-kpi__head">
              <span>Contacted (this page)</span>
              <span className="leads-kpi__icon leads-kpi__icon--amber" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
                </svg>
              </span>
            </div>
            <strong>{summaryCounts.contacted}</strong>
            <small>Follow-up active</small>
          </article>
          <article className="leads-kpi leads-kpi--green">
            <div className="leads-kpi__head">
              <span>Converted / Closed</span>
              <span className="leads-kpi__icon leads-kpi__icon--green" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
            </div>
            <strong>{summaryCounts.converted + summaryCounts.closed}</strong>
            <small>
              {summaryCounts.converted} converted · {summaryCounts.closed} closed
            </small>
          </article>
        </section>

        <section className="leads-panel" aria-label="Website leads list">
          <div className="leads-toolbar leads-toolbar--stacked">
            <div className="leads-toolbar__tabs-row">
              <div className="leads-tabs" role="tablist" aria-label="Filter by lead status">
                {STATUS_OPTIONS.map((opt) => {
                  const isActive = statusFilter === opt.value;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`leads-tab${isActive ? " is-active" : ""}`}
                      onClick={() => {
                        setStatusFilter(opt.value);
                        setPage(1);
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="leads-toolbar__controls">
              <div className="leads-search">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <input
                  type="search"
                  placeholder="Search name, email, organization..."
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                  aria-label="Search leads"
                />
              </div>

              <div className="leads-toolbar__selects">
                <select
                  aria-label="Leads per page"
                  value={limit}
                  onChange={(event) => {
                    setLimit(Number(event.target.value));
                    setPage(1);
                  }}
                >
                  <option value={10}>10 / page</option>
                  <option value={20}>20 / page</option>
                  <option value={50}>50 / page</option>
                  <option value={100}>100 / page</option>
                </select>
              </div>
            </div>
          </div>

          {bannerMessage && (
            <div className="leads-notice leads-notice--success" role="status">
              {bannerMessage}
            </div>
          )}

          {error && (
            <div className="leads-notice leads-notice--error" role="alert">
              <span>{error}</span>
              <button type="button" onClick={fetchLeads}>
                Retry
              </button>
            </div>
          )}

          {loading ? (
            <div className="leads-empty">
              <div className="leads-spinner" aria-hidden="true" />
              <p>Loading website leads...</p>
            </div>
          ) : leads.length === 0 ? (
            <div className="leads-empty">
              <h3>No leads found</h3>
              <p>
                {statusFilter || debouncedSearch
                  ? "Try clearing your search or switching the status filter."
                  : "Submitted website enquiries will appear here automatically."}
              </p>
            </div>
          ) : (
            <>
              <div className="leads-table-wrap">
                <table className="leads-table">
                  <thead>
                    <tr>
                      <th>Contact</th>
                      <th>Phone &amp; Email</th>
                      <th>Interest / Type</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th className="is-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead) => {
                      const isDeletingThis = confirmDeleteId === lead._id;
                      return (
                        <tr key={lead._id}>
                          <td>
                            <div className="org-identity">
                              <span
                                className="org-avatar"
                                style={{
                                  background: "linear-gradient(135deg, #0a2540, #2f80ed)",
                                }}
                                aria-hidden="true"
                              >
                                {getLeadInitials(getLeadName(lead))}
                              </span>
                              <div className="org-identity__text">
                                <button
                                  type="button"
                                  className="leads-name-btn"
                                  onClick={() => handleOpenLead(lead)}
                                >
                                  <strong>{getLeadName(lead)}</strong>
                                  <span>{getLeadOrg(lead)}</span>
                                </button>
                              </div>
                            </div>
                          </td>
                          <td>
                            <div className="leads-contact-cell">
                              <a href={`mailto:${lead.email}`}>{lead.email}</a>
                              <a href={`tel:${lead.phone}`}>{lead.phone}</a>
                            </div>
                          </td>
                          <td>
                            <div className="leads-interest-cell">
                              <strong>{lead.serviceInterest || lead.role || "General Enquiry"}</strong>
                              <span className="leads-type-badge">
                                {lead.leadType || "client"}
                              </span>
                            </div>
                          </td>
                          <td>
                            <select
                              aria-label={`Change status for ${getLeadName(lead)}`}
                              className={`leads-status-select is-${lead.status || "new"}`}
                              value={lead.status || "new"}
                              disabled={updatingId === lead._id}
                              onChange={(event) =>
                                handleInlineStatusChange(lead, event.target.value as LeadStatus)
                              }
                            >
                              <option value="new">New</option>
                              <option value="contacted">Contacted</option>
                              <option value="converted">Converted</option>
                              <option value="closed">Closed</option>
                            </select>
                          </td>
                          <td className="leads-date-cell">{formatDate(lead.createdAt)}</td>
                          <td className="leads-actions-cell">
                            {isDeletingThis ? (
                              <div className="leads-confirm-group">
                                <button
                                  type="button"
                                  className="leads-mini-btn leads-mini-btn--danger"
                                  disabled={deletingId === lead._id}
                                  onClick={() => handleDeleteLead(lead._id)}
                                >
                                  {deletingId === lead._id ? "..." : "Confirm"}
                                </button>
                                <button
                                  type="button"
                                  className="leads-mini-btn"
                                  onClick={() => setConfirmDeleteId(null)}
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <div className="leads-confirm-group">
                                <button
                                  type="button"
                                  className="leads-mini-btn leads-mini-btn--view"
                                  onClick={() => handleOpenLead(lead)}
                                >
                                  View
                                </button>
                                <button
                                  type="button"
                                  className="leads-mini-btn"
                                  onClick={() => setConfirmDeleteId(lead._id)}
                                >
                                  Delete
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="leads-mobile-cards">
                {leads.map((lead) => (
                  <article className="leads-mcard" key={lead._id}>
                    <div className="leads-mcard__top">
                      <div className="org-identity">
                        <span
                          className="org-avatar"
                          style={{
                            background: "linear-gradient(135deg, #0a2540, #2f80ed)",
                          }}
                          aria-hidden="true"
                        >
                          {getLeadInitials(getLeadName(lead))}
                        </span>
                        <div className="org-identity__text">
                          <h3>{getLeadName(lead)}</h3>
                          <p>{getLeadOrg(lead)}</p>
                        </div>
                      </div>
                      <span className={`leads-pill is-${lead.status || "new"}`}>
                        {STATUS_LABELS[lead.status] || "New"}
                      </span>
                    </div>

                    <div className="leads-mcard__specs">
                      <div>
                        <span>Interest</span>
                        <strong>{lead.serviceInterest || lead.role || "General Enquiry"}</strong>
                      </div>
                      <div>
                        <span>Submitted</span>
                        <strong>{formatDate(lead.createdAt)}</strong>
                      </div>
                    </div>

                    <div className="leads-mcard__links">
                      <a href={`tel:${lead.phone}`}>{lead.phone}</a>
                      <a href={`mailto:${lead.email}`}>{lead.email}</a>
                    </div>

                    <div className="leads-mcard__actions">
                      <select
                        aria-label={`Change status for ${getLeadName(lead)}`}
                        value={lead.status || "new"}
                        disabled={updatingId === lead._id}
                        onChange={(event) =>
                          handleInlineStatusChange(lead, event.target.value as LeadStatus)
                        }
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="converted">Converted</option>
                        <option value="closed">Closed</option>
                      </select>
                      <button
                        type="button"
                        className="leads-mini-btn leads-mini-btn--view"
                        onClick={() => handleOpenLead(lead)}
                      >
                        Details
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              <footer className="leads-pagination">
                <span>
                  Page <strong>{page}</strong> of <strong>{totalPages}</strong> ·{" "}
                  <strong>{totalLeads}</strong> total
                </span>
                <div className="leads-pagination__btns">
                  <button
                    type="button"
                    disabled={page <= 1 || loading}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={page >= totalPages || loading}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  >
                    Next
                  </button>
                </div>
              </footer>
            </>
          )}
        </section>
          </>
        )}
      </div>

      {selectedLead && (
        <div
          className="leads-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-lead-title"
          onClick={() => setSelectedLead(null)}
        >
          <aside className="leads-drawer org-drawer" onClick={(event) => event.stopPropagation()}>
            <div
              className="org-drawer__cover"
              style={{
                background: "linear-gradient(135deg, #071b30 0%, #1a66cc 100%)",
              }}
            >
              <button
                type="button"
                className="org-drawer__close"
                aria-label="Close lead details"
                onClick={() => setSelectedLead(null)}
              >
                ×
              </button>

              <div className="org-drawer__hero">
                <div className="org-drawer__logo org-drawer__logo--fallback">
                  {getLeadInitials(getLeadName(selectedLead))}
                </div>
                <div className="org-drawer__title-block">
                  <div className="org-drawer__badges">
                    <span className="org-code-chip">{selectedLead.leadType || "client"}</span>
                    <span className="org-code-chip">
                      {STATUS_LABELS[selectedLead.status] || "New"}
                    </span>
                  </div>
                  <h2 id="drawer-lead-title">{getLeadName(selectedLead)}</h2>
                  <p>{getLeadOrg(selectedLead)}</p>
                </div>
              </div>
            </div>

            <div className="leads-drawer__body">
              {drawerLoading && <p className="leads-drawer__loading">Syncing latest lead details...</p>}

              <div className="leads-drawer__quick">
                <a href={`tel:${selectedLead.phone}`}>Call</a>
                <a
                  href={`https://wa.me/${buildWhatsAppDigits(selectedLead.phone)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
                <a href={`mailto:${selectedLead.email}`}>Email</a>
              </div>

              <dl className="leads-drawer__dl">
                <div>
                  <dt>Email</dt>
                  <dd>{selectedLead.email}</dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>{selectedLead.phone}</dd>
                </div>
                {selectedLead.productName && (
                  <div>
                    <dt>Product</dt>
                    <dd>{selectedLead.productName}</dd>
                  </div>
                )}
                {selectedLead.role && (
                  <div>
                    <dt>Role</dt>
                    <dd>{selectedLead.role}</dd>
                  </div>
                )}
                {selectedLead.currentStatus && (
                  <div>
                    <dt>Current Status</dt>
                    <dd>{selectedLead.currentStatus}</dd>
                  </div>
                )}
                {selectedLead.skills && (
                  <div>
                    <dt>Skills</dt>
                    <dd>{selectedLead.skills}</dd>
                  </div>
                )}
                {selectedLead.portfolio && (
                  <div>
                    <dt>Portfolio</dt>
                    <dd>{selectedLead.portfolio}</dd>
                  </div>
                )}
                <div>
                  <dt>Submitted</dt>
                  <dd>{formatDateTime(selectedLead.createdAt)}</dd>
                </div>
                <div>
                  <dt>Last Updated</dt>
                  <dd>{formatDateTime(selectedLead.updatedAt)}</dd>
                </div>
              </dl>

              <form className="leads-drawer__form" onSubmit={handleDrawerSave}>
                <h3>Manage Lead</h3>

                <label>
                  <span>Status</span>
                  <select
                    value={editStatus}
                    onChange={(event) => setEditStatus(event.target.value as LeadStatus)}
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="converted">Converted</option>
                    <option value="closed">Closed</option>
                  </select>
                </label>

                <label>
                  <span>Service Interest</span>
                  <input
                    type="text"
                    value={editService}
                    onChange={(event) => setEditService(event.target.value)}
                    placeholder="Web Application Development"
                  />
                </label>

                <label>
                  <span>Team / Employee Size</span>
                  <input
                    type="text"
                    value={editSize}
                    onChange={(event) => setEditSize(event.target.value)}
                    placeholder="11-50 employees"
                  />
                </label>

                <label>
                  <span>Project Brief / Message</span>
                  <textarea
                    rows={4}
                    value={editBrief}
                    onChange={(event) => setEditBrief(event.target.value)}
                    placeholder="Project requirements..."
                  />
                </label>

                <div className="leads-drawer__form-actions">
                  <button
                    type="submit"
                    className="leads-btn leads-btn--navy"
                    disabled={savingLead}
                  >
                    {savingLead ? "Saving..." : "Save Changes"}
                  </button>

                  {confirmDeleteId === selectedLead._id ? (
                    <button
                      type="button"
                      className="leads-btn leads-btn--danger"
                      disabled={deletingId === selectedLead._id}
                      onClick={() => handleDeleteLead(selectedLead._id)}
                    >
                      {deletingId === selectedLead._id ? "Deleting..." : "Confirm Delete"}
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="leads-btn leads-btn--ghost"
                      onClick={() => setConfirmDeleteId(selectedLead._id)}
                    >
                      Delete Lead
                    </button>
                  )}
                </div>
              </form>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
