import { useEffect } from "react";
import { useLocation, matchPath } from "react-router-dom";
import { PageTitles } from "../../constants/pageTitles";
import { useAppContext } from "../../context/AppContext";
import { UserType } from "interfaces";

export const PageTitleManager = () => {
  const { pathname } = useLocation();
  const { userDetails, isAuthenticating } = useAppContext();

  const role = userDetails?.userType;

  useEffect(() => {
    if (isAuthenticating || !role) return;

    let title = "Hyre";

    if (matchPath({ path: "/dashboard/*" }, pathname)) {
      switch (role) {
        case UserType.HYRE:
          title = "Hyre Dashboard | Hyre";
          break;

        case UserType.INTERNATIONAL_CARGO_VENDOR:
          title = "Vendor Dashboard | Hyre";
          break;

        case UserType.USER:
          title = "User Dashboard | Hyre";
          break;

        default:
          title = "Dashboard | Hyre";
      }

      document.title = title;
      return;
    }

    for (const [route, value] of Object.entries(PageTitles)) {
      if (matchPath({ path: route, end: true }, pathname)) {
        title = value;
        break;
      }
    }

    document.title = title;
  }, [pathname, role, isAuthenticating]);

  return null;
};
