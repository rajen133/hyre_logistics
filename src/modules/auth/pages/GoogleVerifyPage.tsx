import React, { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useAppContext } from "context";

function GoogleVerifyPage() {
  const [query] = useSearchParams();
  const isSignup = query.get("signup");
  const userType = query.get("userType");

  const {
    handler: { getCurrentHandler },
  } = useAppContext();
  useEffect(() => {
    (async () => {
      localStorage.removeItem("pendingGoogleLoginUserType");
      await getCurrentHandler();
      // TODO check if referral is on from system admin then dynamically navigate the user
      // if (isSignup && userType === UserType.USER) {
      //   navigate(PageLinks.referral.apply);
      // }
    })();
  }, [isSignup, userType]);

  return <></>;
}

export default GoogleVerifyPage;
