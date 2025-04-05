import React, { useContext } from "react";
import { MyButton, MyInput } from "components";
import { Form, Formik } from "formik";
import { AppIconType, QueryNames, UserType } from "interfaces";
import { AuthContext } from "../context";
import { useNavigate, useSearchParams } from "react-router-dom";
import { PageLinks } from "constant";
import * as yup from "yup";
import Logo from "assets/logo.jpg";
import { useAuthorization } from "hooks";
import { capitalizeFirstLetter } from "utils";

function LoginPage() {
  const { loginHandler, googleSignInHandler } = useContext(AuthContext);
  const navigate = useNavigate();
  const { isDevelopmentMode } = useAuthorization();
  const [query, setQuery] = useSearchParams();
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
    if (values?.signWithGoogle) {
      await googleSignInHandler(values, {});
    } else {
      await loginHandler(values, {
        onSuccess: async (res: any) => {
          navigate({
            pathname: PageLinks.auth.loginOtpVerification,
            search: `?${QueryNames.EMAIL}=${res?.email}&${QueryNames.USER_TYPE}=${values?.userType}&${QueryNames.TOKEN}=${encodeURIComponent(res?.hash)}`,
          });
        },
      });
    }
  };
  const TermsUrl = (import.meta.env.VITE_TERMS_CONDIITON_URL as string) || "";
  const onSwitchUser = () => {
    query.set(
      QueryNames.USER_TYPE,
      userType === UserType.USER
        ? UserType.INTERNATIONAL_CARGO_VENDOR
        : UserType.USER,
    );
    setQuery(query);
  };
  return (
    <div
      className={
        "flex flex-col items-center   justify-between h-full bg-bgPrimary "
      }
    >
      <div className={"w-full p-5 "}>
        <img src={Logo} alt={"logo"} className={"h-[50px]  rounded-md "} />
      </div>
      <Formik
        enableReinitialize
        initialValues={{
          userType: selectedUserType,
          email: email || "",
          signWithGoogle: false,
        }}
        validationSchema={yup.object().shape({
          userType: yup.string().required(" "),
          // email: yup
          //   .string()
          //   .email(" ")
          //   .when("signWithGoogle", ([signWithGoogle], schema, options) => {
          //     if (signWithGoogle) {
          //       return schema;
          //     }
          //     return schema.required(" ");
          //   })
          //   .required(" "),
        })}
        onSubmit={onSubmitHandler}
      >
        {({ values, setFieldValue, handleSubmit, submitForm }) => {
          return (
            <Form
              className={
                "flex flex-col gap-5 sm:w-[500px] w-full mt-20 sm:p-0 px-5 sm:border border-none  rounded-md h-[70%]"
              }
            >
              <div className={"flex flex-col"}>
                <span className={"font-bold text-xl"}>Welcome to Hyre.</span>
                <span className={"text-gray-500 text-sm"}>
                  Please sign in or signup below:{" "}
                  {capitalizeFirstLetter(values?.userType)} login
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
                <div className={"flex flex-col gap-2"}>
                  <MyButton htmlType={"submit"} name={"Get Started"} />
                  <div className={"text-center text-sm text-gray-500"}>OR</div>
                  <MyButton
                    iconType={AppIconType.GOOGLE}
                    onClick={async () => {
                      await setFieldValue("signWithGoogle", true);
                      // await submitForm();
                    }}
                    htmlType={"submit"}
                    variant={"outlined"}
                    name={"Continue with Google"}
                  />
                </div>

                <div className={"flex justify-center"}>
                  <span className={"text-sm text-gray-500 text-center"}>
                    By signing up you are agree to the{" "}
                    <a
                      href={TermsUrl}
                      target={"_blank"}
                      className={"underline cursor-pointer"}
                    >
                      Terms and Conditions
                    </a>
                  </span>
                </div>
              </div>
            </Form>
          );
        }}
      </Formik>
      <div className={"flex  justify-center bg-gray-100 w-full py-2 px-5"}>
        <div onClick={onSwitchUser} className={"cursor-pointer text-sm "}>
          Login as:{" "}
          <span className={"text-blue-600"}>
            {userType === UserType.USER ? "Cargo" : "User"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
