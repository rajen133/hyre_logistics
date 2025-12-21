import React, { useEffect } from "react";
import { UserType } from "interfaces";
import { useNavigate, useSearchParams } from "react-router-dom";
import { PageLinks } from "constant";
import { setAccessToken, setRefreshToken } from "utils";
import { useAppContext } from "context";

function GoogleVerifyPage() {
  const navigate = useNavigate();
  const [query] = useSearchParams();
  const accessToken = query.get("accessToken");
  const refreshToken = query.get("refreshToken");
  const isSignup = query.get("signup");
  const userType = query.get("userType");

  const {
    handler: { getCurrentHandler },
  } = useAppContext();
  useEffect(() => {
    (async () => {
      setAccessToken(accessToken);
      setRefreshToken(refreshToken);
      await getCurrentHandler();
      // TODO check if referral is on from system admin then dynamically navigate the user
      // if (isSignup && userType === UserType.USER) {
      //   navigate(PageLinks.referral.apply);
      // }
    })();
  }, [accessToken, refreshToken, isSignup, userType]);

  return <></>;
}

export default GoogleVerifyPage;
