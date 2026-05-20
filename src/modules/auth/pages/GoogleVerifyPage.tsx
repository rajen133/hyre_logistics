import React, { useEffect, useMemo, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAppContext } from "context";
import { PageLinks } from "constant";
import { NotFoundComponent } from "components";
import { QueryNames, UserType } from "interfaces";
import { resolveAuthMode, setVendorDomainSession } from "utils";
import { useHyreAnalytics } from "../../../hooks/useHyreAnalytics";

function GoogleVerifyPage() {
  const [query] = useSearchParams();
  const navigate = useNavigate();
  const loginUserType = query.get(QueryNames.USER_TYPE);
  const loginSpace = query.get(QueryNames.LOGIN_SPACE);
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

  if (authMode.isInvalidHost) {
    return <NotFoundComponent />;
  }

  useEffect(() => {
    if (didStartAuthRestoreRef.current) return;
    didStartAuthRestoreRef.current = true;

    void (async () => {
      if (
        authMode.isVendorMode &&
        authMode.slug &&
        loginSpace &&
        loginUserType === UserType.INTERNATIONAL_CARGO_VENDOR
      ) {
        setVendorDomainSession({
          slug: authMode.slug,
          loginSpace,
          vendorId: loginSpace,
        });
      }

      await getCurrentHandler();
      // TODO check if referral is on from system admin then dynamically navigate the user
      // if (isSignup && userType === UserType.USER) {
      //   navigate(PageLinks.referral.apply);
      // }
    })();
  }, [authMode, getCurrentHandler, loginUserType, loginSpace]);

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
    if (loginSpace) {
      nextQuery.set(QueryNames.LOGIN_SPACE, loginSpace);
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
    loginSpace,
  ]);

  return <></>;
}

export default GoogleVerifyPage;
