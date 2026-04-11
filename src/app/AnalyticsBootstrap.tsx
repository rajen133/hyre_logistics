import { useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";
import { useAppContext } from "context";
import { useHyreAnalytics } from "../hooks/useHyreAnalytics";
import { extractAnalyticsUserContext } from "services/analytics/context";
import { initializeGA4 } from "services/analytics/ga4";
import { resolveAnalyticsEnvironment, syncAnalyticsUserContext } from "services/analytics/tracker";
import {
  initializeSentry,
  syncSentryRouteContext,
  syncSentryUserContext,
} from "services/monitoring/sentry";

export default function AnalyticsBootstrap() {
  const { userDetails } = useAppContext();
  const { trackPageView } = useHyreAnalytics();
  const location = useLocation();
  const analyticsUserContext = useMemo(
    () => extractAnalyticsUserContext(userDetails),
    [userDetails]
  );

  useEffect(() => {
    initializeGA4();
    initializeSentry(resolveAnalyticsEnvironment());
  }, []);

  useEffect(() => {
    syncAnalyticsUserContext(analyticsUserContext);
    syncSentryUserContext(userDetails);
  }, [analyticsUserContext, userDetails]);

  useEffect(() => {
    syncSentryRouteContext(location.pathname);
  }, [location.pathname]);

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
