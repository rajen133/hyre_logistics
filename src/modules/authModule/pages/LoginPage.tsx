import React, { useContext } from "react";

import { Form, Formik } from "formik";
import { useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { MyButton, MyPasswordInput, MyTextField } from "components";

import { DataContext } from "../context";
import { LoginFormik } from "../helpers";
import { AuthTemplate } from "../components";

function LoginPage() {
  const { loginHandler } = useContext(DataContext);
  const navigate = useNavigate();
  const CONTACT_LINK = "https://www.gscaps.com/contact-us/";
  return (
    <AuthTemplate>
      <Formik onSubmit={loginHandler} {...LoginFormik}>
        {({ isSubmitting, errors }) => {
          return (
            <Form
              className={
                "flex flex-col items-center justify-center gap-5  text-[14px] "
              }
            >
              <div
                className={
                  "flex flex-col w-full justify-start gap-2 items-start text-left"
                }
              >
                <h1 className={"font-displaySemiBold text-[20px]"}>
                  Welcome back!
                </h1>
              </div>
              <div className={"flex flex-col gap-4 w-full"}>
                <span
                  className={"text-[14px] text-tRed"}
                  data-testid={"login-error-message"}
                >
                  {typeof errors?.error === "string" && `*${errors?.error}`}
                </span>
                <MyTextField
                  name={"email"}
                  label={"Username or Email"}
                  isRequired
                  placeholder={"username or email"}
                />
                <MyPasswordInput
                  name={"password"}
                  label={"Password"}
                  isRequired
                  placeholder={"*****"}
                />
                <div className={"text-right"}>
                  <span
                    onClick={() => navigate(PageLinks.auth.forgotPassword)}
                    className={"underline  text-primary  cursor-pointer"}
                  >
                    Forgot Password?
                  </span>
                </div>
              </div>
              <MyButton
                className={"w-full"}
                name={"Login"}
                type={"submit"}
                isLoading={isSubmitting}
              />

              <div
                className={
                  "flex items-center gap-10 justify-center  text-[14px] text-tGray mt-10"
                }
              >
                <span className={"cursor-pointer"}>Terms of Use</span>
                <a
                  target={"_blank"}
                  href={"https://www.gscaps.com/privacy-policy/"}
                  className={"cursor-pointer hover:underline"}
                >
                  Privacy Policy
                </a>
                <a
                  className={"cursor-pointer hover:underline"}
                  href={CONTACT_LINK}
                  target={"_blank"}
                >
                  Contact Us
                </a>
                {/*<a*/}
                {/*  className={"cursor-pointer"}*/}
                {/*  href={CONTACT_LINK}*/}
                {/*  target={"_blank"}*/}
                {/*>*/}
                {/*  Help*/}
                {/*</a>*/}
              </div>
            </Form>
          );
        }}
      </Formik>
    </AuthTemplate>
  );
}

export default LoginPage;
