import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { isLocalAnalyticsExcluded, recordPageVisit } from "../../services/visitAnalyticsApi";

function isInternalAdminRoute(pathname: string): boolean {
  return (
    pathname === "/login" ||
    pathname === "/dashboard" ||
    pathname.startsWith("/admin/")
  );
}

export default function SiteVisitTracker() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (isLocalAnalyticsExcluded() || isInternalAdminRoute(pathname)) {
      return;
    }

    const timer = window.setTimeout(() => {
      void recordPageVisit({
        path: pathname,
        pageTitle: document.title || pathname,
      });
    }, 90);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}
