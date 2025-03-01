import React, { useContext } from "react";
import { MyButton, MyInput } from "components";
import { Form, Formik } from "formik";
import { UserType } from "interfaces";
import { AuthContext } from "../context";
import { useNavigate } from "react-router-dom";
import { PageLinks } from "constant";

function LoginPage() {
  const { loginHandler } = useContext(AuthContext);
  const navigate = useNavigate();
  const onSubmitHandler = async (values: any) => {
    await loginHandler(values, {
      onSuccess: async (res: any) => {
        console.log(res);
        navigate({
          pathname: PageLinks.auth.loginOtpVerification,
          search: `?email=${res?.email}&token=${encodeURIComponent(res?.hash)}`,
        });
      },
    });
  };
  return (
    <div className={"flex justify-center "}>
      <Formik
        initialValues={{ userType: UserType.HYRE, email: "" }}
        onSubmit={onSubmitHandler}
      >
        <Form className={"flex flex-col gap-10 w-[400px] mt-20"}>
          <div className={"flex flex-col gap-2"}>
            <span className={"font-bold text-[2rem]"}>Login</span>
            <span>Login to using using app</span>
          </div>
          <div className={"flex flex-col gap-5"}>
            <MyInput
              label={"User type"}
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
              isRequired
              placeholder={"Enter email"}
              name={"email"}
            />
            <MyButton htmlType={"submit"} name={"Login"} />
          </div>
        </Form>
      </Formik>
    </div>
  );
}

export default LoginPage;
