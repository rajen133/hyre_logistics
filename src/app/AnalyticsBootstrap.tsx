import { useEffect } from "react";
import { useAppContext } from "context";
import { useHyreAnalytics } from "../hooks/useHyreAnalytics";
import { initializeGA4 } from "services/analytics/ga4";
import { syncAnalyticsUserContext } from "services/analytics/tracker";

export default function AnalyticsBootstrap() {
  const { userDetails } = useAppContext();
  const { trackPageView } = useHyreAnalytics();

  useEffect(() => {
    initializeGA4();
  }, []);

  useEffect(() => {
    syncAnalyticsUserContext({
      userId: userDetails?._id,
      vendorId: userDetails?.vendor?._id,
      userType: userDetails?.userType,
    });
  }, [userDetails?._id, userDetails?.userType, userDetails?.vendor?._id]);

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
