import { useEffect, useMemo } from "react";
import { useAppContext } from "context";
import { useHyreAnalytics } from "../hooks/useHyreAnalytics";
import { extractAnalyticsUserContext } from "services/analytics/context";
import { initializeGA4 } from "services/analytics/ga4";
import { syncAnalyticsUserContext } from "services/analytics/tracker";

export default function AnalyticsBootstrap() {
  const { userDetails } = useAppContext();
  const { trackPageView } = useHyreAnalytics();
  const analyticsUserContext = useMemo(
    () => extractAnalyticsUserContext(userDetails),
    [userDetails]
  );

  useEffect(() => {
    initializeGA4();
  }, []);

  useEffect(() => {
    syncAnalyticsUserContext(analyticsUserContext);
  }, [analyticsUserContext]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      trackPageView();
    }, 0);

    return () => {
      window.clearTimeout(timer);
    };
  }, [trackPageView]);

  return null;
}
