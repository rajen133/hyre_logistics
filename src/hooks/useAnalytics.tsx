import { useCallback } from "react";
import { useLocation } from "react-router-dom";
import { useAppContext } from "context";
import { HyreAnalyticsEvent, IAnalyticsBaseContext } from "services/analytics/events";
import { resolveAnalyticsEnvironment, trackHyreAnalyticsEvent } from "services/analytics/tracker";

export function useAnalytics() {
  const location = useLocation();
  const { userDetails } = useAppContext();

  const buildBaseContext = useCallback(
    (overrides: Partial<IAnalyticsBaseContext> = {}): IAnalyticsBaseContext => ({
      environment: resolveAnalyticsEnvironment(),
      routePath: `${location.pathname}${location.search}${location.hash}`,
      routeTitle: typeof document !== "undefined" ? document.title : undefined,
      userId: userDetails?._id,
      vendorId: userDetails?.vendor?._id,
      userType: userDetails?.userType,
      ...overrides,
    }),
    [
      location.hash,
      location.pathname,
      location.search,
      userDetails?._id,
      userDetails?.userType,
      userDetails?.vendor?._id,
    ]
  );

  const track = useCallback((event: HyreAnalyticsEvent) => {
    trackHyreAnalyticsEvent(event);
  }, []);

  return {
    buildBaseContext,
    track,
  };
}
