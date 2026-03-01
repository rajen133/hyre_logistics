import React, { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useAppContext } from "context";
import { PageLinks } from "constant";

function GoogleVerifyPage() {
  const [query] = useSearchParams();
  const navigate = useNavigate();
  const isSignup = query.get("signup");
  const userType = query.get("userType");
  const error = query.get("error");

  const {
    handler: { getCurrentHandler },
  } = useAppContext();

  useEffect(() => {
    (async () => {
      // if (error) return navigate(PageLinks.auth.googleLoginFailed, { replace: true });

      try {
        await getCurrentHandler();
        // TODO check if referral is on from system admin then dynamically navigate the user
        // if (isSignup && userType === UserType.USER) {
        //   navigate(PageLinks.referral.apply);
        // }
      } catch (err) {
        // Wait for isAuthenticating to be set to false before navigating
        setTimeout(() => {
          navigate(PageLinks.auth.googleLoginFailed, { replace: true });
        }, 0);
      }
    })();
  }, [isSignup, userType, error]);

  return <></>;
}

export default GoogleVerifyPage;
