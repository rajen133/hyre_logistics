import React, { useContext } from "react";
import { MyButton, MyInput } from "components";
import { Form, Formik } from "formik";
import { ParamsNames, QueryNames, UserType } from "interfaces";
import { AuthContext } from "../context";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { PageLinks } from "constant";
import * as yup from "yup";
import Logo from "assets/logo.jpg";
import { useAuthorization, useQueryParams } from "hooks";
function LoginPage() {
  const { loginHandler } = useContext(AuthContext);
  const navigate = useNavigate();
  const { isDevelopmentMode } = useAuthorization();
  const [query] = useSearchParams();
  const email = query.get(QueryNames.EMAIL);
  const userType = query.get(QueryNames.USER_TYPE);

  const selectedUserType = (() => {
    switch (userType) {
      case UserType.HYRE:
        return UserType.HYRE;
      case UserType.INTERNATIONAL_CARGO_VENDOR:
        return UserType.INTERNATIONAL_CARGO_VENDOR;
      default:
        return UserType.USER;
    }
  })();

  const onSubmitHandler = async (values: any) => {
    await loginHandler(values, {
      onSuccess: async (res: any) => {
        navigate({
          pathname: PageLinks.auth.loginOtpVerification,
          search: `?${QueryNames.EMAIL}=${res?.email}&${QueryNames.USER_TYPE}=${values?.userType}&${QueryNames.TOKEN}=${encodeURIComponent(res?.hash)}`,
        });
      },
    });
  };
  return (
    <div
      className={
        "flex flex-col items-center   justify-between h-full bg-bgPrimary p-5"
      }
    >
      <div className={"w-full "}>
        <img src={Logo} alt={"logo"} className={"h-[50px]  rounded-md "} />
      </div>
      <Formik
        initialValues={{ userType: selectedUserType, email: email || "" }}
        validationSchema={yup.object().shape({
          userType: yup.string().required(" "),
          email: yup.string().required(" "),
        })}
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
            {isDevelopmentMode && (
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
            )}
            <MyInput
              autoFocus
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
      <div></div>
    </div>
  );
}

export default LoginPage;
