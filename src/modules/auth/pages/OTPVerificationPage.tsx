import React, { useContext } from "react";
import { MyButton, MyInput } from "components";
import { Form, Formik } from "formik";
import { AuthContext } from "../context";
import { useNavigate, useSearchParams } from "react-router-dom";
import Logo from "assets/logo.jpg";
import { PageLinks } from "constant";

function OTPVerificationPage() {
  const { validateOTPHandler } = useContext(AuthContext);
  const [query] = useSearchParams();
  const email = query.get("email");
  const token = decodeURIComponent(query.get("token"));
  const navigate = useNavigate();

  const onSubmitHandler = async (values: any) => {
    await validateOTPHandler(values, {
      onSuccess: async (res: any) => {
        const isSignup = res?.signup;
        isSignup && navigate(PageLinks.referral.apply);
      },
    });
  };
  return (
    <div className={"flex justify-center h-full bg-bgPrimary pt-36"}>
      <div>
        <img
          src={Logo}
          alt={"logo"}
          className={"h-[50px]  rounded-md fixed top-10 left-10"}
        />
      </div>
      <div>
        <Formik
          initialValues={{ otp: "", hash: token }}
          onSubmit={onSubmitHandler}
        >
          <Form
            className={
              "flex flex-col gap-5 sm:w-[500px] w-full mt-20 border p-5 rounded-md"
            }
          >
            <div className={"flex flex-col"}>
              <span className={"font-bold text-xl"}>Welcome to Hyre.</span>
              <span className={"text-gray-500 text-sm"}>
                Please sign in or signup below
              </span>
            </div>
            <div className={"flex flex-col gap-5"}>
              <MyInput
                inputType={"otp"}
                otpLength={6}
                isRequired
                name={"otp"}
              />
              <MyButton htmlType={"submit"} name={"Verify"} />
            </div>
            <div className={"flex justify-center"}>
              <span className={"text-sm text-gray-500 text-center"}>
                Want to signup with a different email?{" "}
                <span
                  onClick={() => navigate(PageLinks.auth.login)}
                  className={"font-bold text-black cursor-pointer"}
                >
                  Go back
                </span>
              </span>
            </div>
          </Form>
        </Formik>
      </div>
    </div>
  );
}

export default OTPVerificationPage;
