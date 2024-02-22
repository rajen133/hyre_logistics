import React, { useContext, useState } from "react";
import { Form, Formik, FormikBag } from "formik";
import { useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { AppContext } from "context";
import { MyButton, MyPasswordInput, MyTextField } from "components";
import { getIconHelper } from "utils";
import { IconTypeEnum } from "interfaces";

import { DataContext } from "../context";
import { AuthTemplate } from "../components";
import { ForgotPasswordFormik } from "../helpers";

function ForgotPasswordPage() {
  const [formError, setFormError] = useState(null);
  const navigate = useNavigate();
  const {
    searchUserHandler,
    resetPasswordHandler,
    validateAndSendOTPHandler,
    validateOTPHandler,
  } = useContext(DataContext);
  const MessageIcon = getIconHelper(IconTypeEnum.MESSAGE);
  const LoginIcon = getIconHelper(IconTypeEnum.LOG_OUT);
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const onSubmitHandler = async (
    values,
    { setFieldValue, setFieldError }: FormikBag<any, any>
  ) => {
    // 0-> find account. 1-> select method. 2-> Phone number. 3-> Validate OTP. 4-> Change password
    setLoadingState(true);
    setFormError(null);
    const { email, contact_number, otp, password, confirmation, step } = values;
    let payload = {
      recovery: true,
      email,
      ...(step >= 2 ? { contact_number } : {}),
      ...(step >= 3 ? { otp } : {}),
      ...(step == 4 ? { password, confirmation } : {}),
    };
    if (step == 1) {
      await setFieldValue("step", 2);
      setLoadingState(false);
      return;
    }
    if (step == 4 && values?.password !== values?.confirmation) {
      setFieldError("confirmation", " ");
      setFormError("Password and confirmation password must be same");
      setLoadingState(false);
      return;
    }
    const submitFunction = (() => {
      switch (step) {
        case 0:
          return searchUserHandler;
        case 2:
          return validateAndSendOTPHandler;
        case 3:
          return validateOTPHandler;
        case 4:
          return resetPasswordHandler;
        default:
          return null;
      }
    })();
    if (!submitFunction) {
      setLoadingState(false);
      return;
    }
    submitFunction(payload, {
      onError(error) {
        setFormError(
          error?.message || error?.error?.message || error?.toString()
        );
        setLoadingState(false);
      },
      onSuccess(payload?: any): any {
        setLoadingState(false);
        if (payload != 200) {
          return;
        }
        if (step == 4) {
          navigate(PageLinks.auth.login);
          return;
        }
        setFieldValue("step", step + 1);
      },
    });
  };

  const pageTitle = (step, values?: any) => {
    switch (step) {
      case 0:
        return "Please enter your email or user name to search for your account.";
      case 1:
        return "Choose how you want to get verification code:";
      case 2:
        return `Please enter your phone number associated with this account. We'll send an verification code to that number.`;
      case 3:
        return `Please enter the verification code sent to your registered number: <${
          values?.contact_number || ""
        }>`;
      case 4:
        return "Your new password must be different from previously used password.";
    }
    return "";
  };
  const FormComponent = (step, handleSubmit) => {
    switch (step) {
      case 0:
        return (
          <MyTextField placeholder={"User name or email"} name={"email"} />
        );
      case 1:
        return (
          <div className={"flex flex-col gap-2"}>
            <div className={"flex flex-col"}>
              <button
                onClick={handleSubmit}
                type={"button"}
                className={
                  "flex items-center gap-2 text-left cursor-pointer  p-3  text-[14px] hover:bg-gray-100 border-y-[1px]"
                }
              >
                <MessageIcon className={"text-blue-500 text-[20px]"} />
                Get verification code at your registered number.
              </button>
            </div>
          </div>
        );
      case 2:
        return (
          <MyTextField placeholder={"Phone number"} name={"contact_number"} />
        );
      case 3:
        return <MyTextField placeholder={"Enter OTP"} name={"otp"} />;
      case 4:
        return (
          <div className={"flex flex-col gap-2"}>
            <MyPasswordInput
              label={"New Password"}
              isRequired={true}
              placeholder={"New password"}
              name={"password"}
            />
            <MyPasswordInput
              label={"Confirm Password"}
              isRequired={true}
              placeholder={"Confirm password"}
              name={"confirmation"}
            />
          </div>
        );
    }
    return <></>;
  };
  return (
    <AuthTemplate>
      <Formik
        initialValues={ForgotPasswordFormik.initialValues}
        validationSchema={ForgotPasswordFormik.validationSchema}
        onSubmit={onSubmitHandler}
      >
        {({ values, handleSubmit }) => {
          const step = values?.step;
          return (
            <Form className={"flex flex-col gap-5 mt-52"}>
              <div className={"flex flex-col gap-1"}>
                <span className={"font-displaySemiBold text-[20px]"}>
                  {step == 0
                    ? "Find Your account"
                    : step == 4
                    ? "Create New Password"
                    : "Account Recovery"}
                </span>
                <span className={"text-[14px] text-gray-500"}>
                  {pageTitle(values?.step, values)}
                </span>
              </div>

              <div className={"flex flex-col gap-4"}>
                {formError ? (
                  <div
                    className={
                      "bg-red-50 p-2 rounded-md text-red-500 text-[14px]"
                    }
                  >
                    {formError}
                  </div>
                ) : (
                  ""
                )}
                {FormComponent(values?.step, handleSubmit)}
                <div className={"flex flex-col gap-4"}>
                  {values?.step !== 1 && (
                    <MyButton
                      type={"submit"}
                      colorType={values?.step == 4 ? "primary" : "blue"}
                      name={values?.step == 4 ? "Submit" : "Next"}
                    />
                  )}

                  <div
                    onClick={() => navigate(PageLinks.auth.login)}
                    className={
                      "flex items-center text-gray-500 gap-1 cursor-pointer hover:underline text-[14px]"
                    }
                  >
                    <LoginIcon /> Remembered password? Sign in
                  </div>
                </div>
              </div>
            </Form>
          );
        }}
      </Formik>
    </AuthTemplate>
  );
}

export default ForgotPasswordPage;
