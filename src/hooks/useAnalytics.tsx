import { useCallback } from "react";
import { useLocation } from "react-router-dom";
import { useAppContext } from "context";
import {
  extractAnalyticsUserContext,
  getAnalyticsRoutePath,
  getAnalyticsRouteTitle,
} from "services/analytics/context";
import { HyreAnalyticsEvent, IAnalyticsBaseContext } from "services/analytics/eventCatalog";
import { resolveAnalyticsEnvironment, trackHyreAnalyticsEvent } from "services/analytics/tracker";

export function useAnalytics() {
  const { pathname } = useLocation();
  const { userDetails } = useAppContext();

  const buildBaseContext = useCallback(
    (overrides: Partial<IAnalyticsBaseContext> = {}): IAnalyticsBaseContext => {
      return {
        environment: resolveAnalyticsEnvironment(),
        routePath: getAnalyticsRoutePath({ pathname }),
        routeTitle: getAnalyticsRouteTitle(),
        ...extractAnalyticsUserContext(userDetails),
        ...overrides,
      };
    },
    [pathname, userDetails]
  );

  const track = useCallback((event: HyreAnalyticsEvent) => {
    trackHyreAnalyticsEvent(event);
  }, []);

  return {
    buildBaseContext,
    track,
  };
}
