import React, { useContext, useEffect } from "react";
import { Form, Formik, FormikHelpers, useFormikContext } from "formik";
import { useNavigate, useSearchParams } from "react-router-dom";

import { MyButton, MyInput } from "components";
import { AuthContext } from "../context";
import Logo from "assets/logo.jpg";
import { PageLinks } from "constant";
import { QueryNames, UserType } from "interfaces";
import { OtpFormik } from "../helpers";

function OTPVerificationPage() {
  const { validateOTPHandler } = useContext(AuthContext);
  const [query] = useSearchParams();

  const email = (query.get(QueryNames.EMAIL) || "").replace(/\s/g, "+");
  const token = query.get(QueryNames.TOKEN) || "";
  const userType = query.get(QueryNames.USER_TYPE);
  const navigate = useNavigate();

  useEffect(() => {
    if (!token || !email || !userType) {
      navigate(PageLinks.auth.login, { replace: true });
    }
  }, [token, email, userType, navigate]);

  const onSubmitHandler = async (values: any, helpers?: FormikHelpers<any>) => {
    await validateOTPHandler(values, {
      onSuccess: async (res: any) => {
        // TODO dynamically decide if referral is turned on
        // if (res?.signup && res?.userType === UserType.USER) {
        //   navigate(PageLinks.referral.apply);
        // }
      },
      onError: async (err) => {
        helpers?.setFieldError("otp", " ");
      },
    });
  };

  return (
    <div className="flex flex-col min-h-screen items-center bg-bgPrimary p-6">
      {/* Logo */}
      <div className="w-full flex justify-start">
        <img src={Logo} alt="logo" className="h-[50px] rounded-md" />
      </div>

      {/* Form Section */}
      <div className="mt-10 w-full flex flex-col items-center">
        <Formik
          initialValues={{ ...OtpFormik.initialValue(), hash: token }}
          validationSchema={OtpFormik.validationSchema}
          onSubmit={onSubmitHandler}
        >
          <Form className="flex flex-col gap-6 w-full max-w-md bg-white sm:border border-gray-200 rounded-lg p-6">
            {/* Headings */}
            <div className="text-center sm:text-left space-y-3">
              <h1 className="font-bold text-2xl text-gray-900">Welcome to Hyre 👋</h1>

              <p className="text-sm text-gray-500 leading-relaxed">
                Please sign in or signup below
              </p>

              {email && (
                <p className="text-sm text-gray-600 leading-relaxed">
                  We just sent a one-time code to{" "}
                  <span className="font-semibold text-gray-800">{email}</span>
                </p>
              )}
            </div>

            {/* OTP Input + Submit */}
            <div className="flex flex-col gap-5">
              <MyInput autoFocus inputType="otp" otpLength={6} isRequired name="otp" />
              <MyButton htmlType="submit" name="Verify" />
            </div>

            {/* Go Back */}
            <div className="text-center text-sm text-gray-500">
              Want to signup with a different email?{" "}
              <span
                className="font-bold text-black cursor-pointer"
                onClick={() =>
                  navigate({
                    pathname: PageLinks.auth.login,
                    search: `?${new URLSearchParams({
                      [QueryNames.EMAIL]: email,
                      [QueryNames.USER_TYPE]: userType || "",
                    }).toString()}`,
                  })
                }
              >
                Go back
              </span>
            </div>

            <FormListener />
          </Form>
        </Formik>
      </div>

      <div className="mt-auto mb-4" />
    </div>
  );
}

// ✅ Automatically submits OTP when all 6 digits are filled and numeric
function FormListener() {
  const { values, submitForm, isValid, isSubmitting } = useFormikContext<any>();

  useEffect(() => {
    if (values?.otp?.length === 6 && isValid && !isSubmitting) {
      void submitForm();
    }
  }, [values?.otp, isValid, isSubmitting, submitForm]);

  return null;
}

export default OTPVerificationPage;
