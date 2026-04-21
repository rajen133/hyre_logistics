import React, { useEffect, useMemo, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAppContext } from "context";
import { PageLinks } from "constant";
import { QueryNames, UserType } from "interfaces";
import { resolveAuthMode, setVendorDomainSession } from "utils";
import { useHyreAnalytics } from "../../../hooks/useHyreAnalytics";

function GoogleVerifyPage() {
  const [query] = useSearchParams();
  const navigate = useNavigate();
  const loginUserType = query.get(QueryNames.USER_TYPE);
  const workspaceID = query.get("workspace") || query.get(QueryNames.WORKSPACE_ID);
  const returnUrl = query.get(QueryNames.RETURN_URL);
  const authMode = useMemo(
    () => resolveAuthMode({ queryUserType: loginUserType }),
    [loginUserType]
  );
  const didStartAuthRestoreRef = useRef(false);
  const didTrackSuccessRef = useRef(false);
  const { trackAuthLoginSucceeded } = useHyreAnalytics();

  const {
    isAuthenticated,
    isAuthenticating,
    handler: { getCurrentHandler },
  } = useAppContext();

  useEffect(() => {
    if (didStartAuthRestoreRef.current) return;
    didStartAuthRestoreRef.current = true;

    void (async () => {
      if (
        authMode.isVendorMode &&
        authMode.slug &&
        workspaceID &&
        loginUserType === UserType.INTERNATIONAL_CARGO_VENDOR
      ) {
        setVendorDomainSession({
          slug: authMode.slug,
          workspaceID,
        });
      }

      await getCurrentHandler();
      // TODO check if referral is on from system admin then dynamically navigate the user
      // if (isSignup && userType === UserType.USER) {
      //   navigate(PageLinks.referral.apply);
      // }
    })();
  }, [authMode, getCurrentHandler, loginUserType, workspaceID]);

  useEffect(() => {
    if (!didStartAuthRestoreRef.current || isAuthenticating) return;

    if (isAuthenticated) {
      if (!didTrackSuccessRef.current) {
        didTrackSuccessRef.current = true;
        trackAuthLoginSucceeded({ authMethod: "google" });
      }
      return;
    }

    const nextQuery = new URLSearchParams();
    if (loginUserType) {
      nextQuery.set(QueryNames.USER_TYPE, loginUserType);
    }
    if (workspaceID) {
      nextQuery.set(QueryNames.WORKSPACE_ID, workspaceID);
    }
    if (returnUrl) {
      nextQuery.set(QueryNames.RETURN_URL, returnUrl);
    }
    nextQuery.set("error", "Unable to restore your Google login session.");
    navigate(
      {
        pathname: PageLinks.auth.googleLoginFailed,
        search: `?${nextQuery.toString()}`,
      },
      { replace: true }
    );
  }, [
    isAuthenticated,
    isAuthenticating,
    loginUserType,
    navigate,
    returnUrl,
    trackAuthLoginSucceeded,
    workspaceID,
  ]);

  return <></>;
}

export default GoogleVerifyPage;
