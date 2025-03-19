import React, { useContext } from "react";
import { MyButton, MyInput } from "components";
import { Form, Formik } from "formik";
import { UserType } from "interfaces";
import { AuthContext } from "../context";
import { useNavigate } from "react-router-dom";
import { PageLinks } from "constant";
import * as yup from "yup";
import Logo from "assets/logo.jpg";
function LoginPage() {
  const { loginHandler } = useContext(AuthContext);
  const navigate = useNavigate();
  const onSubmitHandler = async (values: any) => {
    await loginHandler(values, {
      onSuccess: async (res: any) => {
        navigate({
          pathname: PageLinks.auth.loginOtpVerification,
          search: `?email=${res?.email}&token=${encodeURIComponent(res?.hash)}`,
        });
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
          initialValues={{ userType: UserType.HYRE, email: "" }}
          validationSchema={yup.object().shape({
            userType: yup.string().required(" "),
            email: yup.string().email(" ").required(" "),
          })}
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
                name={"userType"}
                inputType={"radio"}
                radioOptions={[
                  {
                    label: "Hyre",
                    value: UserType.HYRE,
                  },
                  {
                    label: "User",
                    value: UserType.USER,
                  },
                  {
                    label: "Cargo",
                    value: UserType.INTERNATIONAL_CARGO_VENDOR,
                  },
                ]}
              />
              <MyInput
                label={"Email"}
                placeholder={"Enter your email address"}
                name={"email"}
              />
              <MyButton htmlType={"submit"} name={"Get Started"} />
              <div className={"flex justify-center"}>
                <span className={"text-sm text-gray-500 text-center"}>
                  By signing up you are agree to the{" "}
                  <span className={"underline cursor-pointer"}>
                    Terms and Conditions
                  </span>
                </span>
              </div>
            </div>
          </Form>
        </Formik>
      </div>
    </div>
  );
}

export default LoginPage;
