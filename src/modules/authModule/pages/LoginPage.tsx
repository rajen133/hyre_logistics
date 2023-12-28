import React, { useContext } from "react";
import { Form, Formik } from "formik";

import LoginImage from "assets/images/login_image.svg";
import Logo from "assets/images/gsLogo.png";
import { DataContext } from "../context";
import { LoginFormik } from "../helpers";
import { MyButton, MyPasswordInput, MyTextField } from "components";

function LoginPage() {
  const { loginHandler } = useContext(DataContext);
  return (
    <div className={"grid grid-cols-12 h-[100vh] "}>
      <div
        className={
          "flex flex-col justify-around col-span-7 p-10 bg-blue-500  text-white "
        }
      >
        <div
          className={
            "flex flex-col bg-white w-[100px] h-[100px] rounded-full shadow-md"
          }
        >
          <img
            alt={"logo"}
            src={Logo}
            className={"w-full h-full object-contain"}
          />
        </div>

        <div className={"flex items-center justify-center"}>
          <img
            alt={"loginImage"}
            className={"object-contain h-[300px] w-[300px]"}
            src={LoginImage}
          />
        </div>
        <div className={"flex flex-col gap-2 items-center"}>
          <h1 className=" font-displayBold text-[22px]">
            GSCAPS - Complete School Management Software
          </h1>
          <p className={"text-[16px] text-center"}>
            "Empower Education, Simplify Success: Unleash Potential with Our
            Complete School Management Software!"
          </p>
        </div>
      </div>
      <div className={"grid col-span-5 bg-white px-20"}>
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
                      onClick={() => {}}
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
                  <span className={"cursor-pointer"}>Privacy Policy</span>
                  <span className={"cursor-pointer"}>Contact Us</span>
                  <span className={"cursor-pointer"}>Help</span>
                </div>
              </Form>
            );
          }}
        </Formik>
      </div>
    </div>
  );
}

export default LoginPage;
