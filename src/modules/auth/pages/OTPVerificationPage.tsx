import React, { useContext, useEffect } from "react";
import { MyButton, MyInput } from "components";
import { Form, Formik, useFormikContext } from "formik";
import { AuthContext } from "../context";
import { useNavigate, useSearchParams } from "react-router-dom";
import Logo from "assets/logo.jpg";
import { PageLinks } from "constant";
import { QueryNames, UserType } from "interfaces";

function OTPVerificationPage() {
  const { validateOTPHandler } = useContext(AuthContext);
  const [query] = useSearchParams();
  const email = query.get(QueryNames.EMAIL);
  const token = decodeURIComponent(query.get(QueryNames.TOKEN));
  const userType = query.get(QueryNames.USER_TYPE);
  const navigate = useNavigate();

  const onSubmitHandler = async (values: any) => {
    await validateOTPHandler(values, {
      onSuccess: async (res: any) => {
        res?.signup &&
          res?.userType === UserType.USER &&
          navigate(PageLinks.referral.apply);
      },
    });
  };
  return (
    <div
      className={
        "flex flex-col  justify-between items-center h-full bg-bgPrimary p-5"
      }
    >
      <div className={"w-full"}>
        <img src={Logo} alt={"logo"} className={"h-[50px]  rounded-md "} />
      </div>
      <Formik
        initialValues={{ otp: "", hash: token }}
        onSubmit={onSubmitHandler}
      >
        <Form
          className={
            "flex flex-col gap-5 sm:w-[500px] w-full mt-20 sm:border border-none  rounded-md h-[70%]"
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
              autoFocus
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
                onClick={() =>
                  navigate({
                    pathname: PageLinks.auth.login,
                    search: `?${QueryNames.EMAIL}=${email}&${QueryNames.USER_TYPE}=${userType}`,
                  })
                }
                className={"font-bold text-black cursor-pointer"}
              >
                Go back
              </span>
            </span>
            <FormListener />
          </div>
        </Form>
      </Formik>
      <div></div>
    </div>
  );
}

function FormListener() {
  const { values, submitForm } = useFormikContext<any>();

  useEffect(() => {
    (async () => {
      if (values?.otp?.length === 6) {
        await submitForm();
      }
    })();
  }, [values?.otp]);
  return <></>;
}
export default OTPVerificationPage;
