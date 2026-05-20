import React, { useContext, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Logo from "assets/logo.jpg";
import { PageLinks } from "constant";
import { MyButton, LoginFailedIcon, NotFoundComponent } from "components";
import { AuthContext } from "../context";
import { QueryNames } from "interfaces";
import { getSanitizedReturnUrl, resolveAuthMode } from "utils";
import { useHyreAnalytics } from "../../../hooks/useHyreAnalytics";

function GoogleLoginFailed() {
  const navigate = useNavigate();
  const [query] = useSearchParams();
  const authContext = useContext(AuthContext);
  const { trackAuthLoginFailed } = useHyreAnalytics();
  const errorMessage = query.get("error") || "We couldn't complete your login. Please try again.";
  const userType = query.get(QueryNames.USER_TYPE);
  const authMode = resolveAuthMode({ queryUserType: userType });
  const loginSpace = query.get(QueryNames.LOGIN_SPACE);
  const returnUrl = getSanitizedReturnUrl(query.get(QueryNames.RETURN_URL));

  if (authMode.isInvalidHost) {
    return <NotFoundComponent />;
  }

  useEffect(() => {
    trackAuthLoginFailed({
      authMethod: "google",
      errorCode: errorMessage,
    });
  }, [errorMessage, trackAuthLoginFailed]);

  const handleRetryLogin = () => {
    if (userType) {
      void authContext.googleSignInHandler(
        {
          userType,
          ...(loginSpace ? { loginSpace } : {}),
          ...(returnUrl ? { returnUrl } : {}),
        },
        {}
      );
    } else {
      navigate(PageLinks.auth.login);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-bgPrimary">
      <div className="flex flex-col flex-grow p-6 mb-1">
        {/* Logo */}
        <div className="w-full flex justify-start mb-6">
          <img src={Logo} alt="logo" className="h-[50px] rounded-md" />
        </div>

        {/* Centered Card */}
        <div className="flex flex-grow justify-center items-start pt-[60px]">
          <div className="w-full max-w-[448px] min-w-[311px] border border-[#D9D9D9] rounded-lg p-4 gap-5 flex flex-col items-center bg-white">
            <div className="flex flex-col items-center gap-4">
              <LoginFailedIcon />
              <div>
                <span className="font-bold text-2xl leading-5 text-center text-black">
                  Login Failed
                </span>
              </div>
              <span className="font-medium text-sm leading-5 text-center text-[#606060]">
                {errorMessage}
              </span>
            </div>
            <div className="flex flex-col w-full max-w-[400px] gap-4">
              <MyButton
                onClick={() => navigate("/")}
                name="Go to Home"
                className="w-full h-[40px] rounded-lg px-[15px] gap-[10px] bg-black text-white"
              />
              <MyButton
                onClick={handleRetryLogin}
                name="Retry Login"
                variant="outlined"
                className="w-full h-[40px] rounded-lg px-[15px] gap-[10px] border border-[#0000004D] text-[#000000CC] bg-transparent"
              />
              <div className="flex justify-center">
                <span className="font-inter font-medium text-sm leading-5 text-center decoration-solid decoration-auto text-[#606060]">
                  Need help? Contact{" "}
                  <a
                    href="https://hyre.com.np/#contact"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#606060] underline hover:text-[#1677ff]"
                  >
                    support
                  </a>
                  .
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default GoogleLoginFailed;
