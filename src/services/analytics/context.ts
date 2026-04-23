import { IUser } from "interfaces";
import { IAnalyticsBaseContext } from "./eventCatalog";

type AnalyticsLocationInput = {
  hash?: string;
  pathname?: string;
  search?: string;
};

export function sanitizeAnalyticsRoutePath(pathname = "/") {
  const [pathOnly] = pathname.split(/[?#]/, 1);
  return pathOnly || "/";
}

export function getAnalyticsRoutePath(location?: AnalyticsLocationInput) {
  return sanitizeAnalyticsRoutePath(location?.pathname || "/");
}

export function getAnalyticsRouteTitle() {
  if (typeof document === "undefined") return undefined;
  const trimmedTitle = document.title.trim();
  return trimmedTitle ? trimmedTitle.slice(0, 120) : undefined;
}

export function extractAnalyticsUserContext(
  userDetails?: Partial<IUser> | null
): Pick<IAnalyticsBaseContext, "userId" | "vendorId" | "userType"> {
  return {
    userId: userDetails?._id,
    vendorId: userDetails?.vendor?._id,
    userType: userDetails?.userType,
  };
}
