import React, { useContext, useEffect } from "react";
import { MyButton, MyInput } from "components";
import { Form, Formik } from "formik";
import { AppIconType, QueryNames, UserType } from "interfaces";
import { AuthContext } from "../context";
import { useNavigate, useSearchParams } from "react-router-dom";
import { PageLinks } from "constant";
import * as yup from "yup";
import Logo from "assets/logo.jpg";
import { useAuthorization } from "hooks";
import { capitalizeFirstLetter, setAccessToken, setRefreshToken } from "utils";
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
      if (isSignup && userType === UserType.USER) {
        navigate(PageLinks.referral.apply);
      }
    })();
  }, [accessToken, refreshToken, isSignup, userType]);

  return <div></div>;
}

export default GoogleVerifyPage;
