import React, { useContext } from "react";
import { MyButton, MyInput } from "components";
import { Form, Formik } from "formik";
import { AuthContext } from "../context";
import { useNavigate, useSearchParams } from "react-router-dom";

function OTPVerificationPage() {
  const { validateOTPHandler } = useContext(AuthContext);
  const [query] = useSearchParams();
  const email = query.get("email");
  const token = decodeURIComponent(query.get("token"));
  const navigate = useNavigate();

  const onSubmitHandler = async (values: any) => {
    await validateOTPHandler(values, {
      onSuccess: async (res: any) => {},
    });
  };
  return (
    <div className={"flex justify-center "}>
      <Formik
        initialValues={{ otp: "", hash: token }}
        onSubmit={onSubmitHandler}
      >
        <Form className={"flex flex-col gap-10 w-[400px] mt-20"}>
          <div className={"flex flex-col gap-2"}>
            <span className={"font-bold text-[2rem]"}>OTP Verification</span>
            <span>
              One Time Password (OTP) has been sent via Email to {email}
            </span>
          </div>
          <div className={"flex flex-col gap-5"}>
            <MyInput
              inputType={"otp"}
              otpLength={6}
              label={"OTP"}
              isRequired
              name={"otp"}
            />
            <MyButton htmlType={"submit"} name={"Verify OTP"} />
          </div>
        </Form>
      </Formik>
    </div>
  );
}

export default OTPVerificationPage;
