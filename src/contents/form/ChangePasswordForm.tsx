import React, { useContext } from "react";
import { Form, Formik } from "formik";
import { ChangePasswordFormik } from "utils";
import { MyButton, MyPasswordInput } from "components";
import { AppContext } from "context";

function ChangePasswordForm({
  onSuccessCallbackHandler,
}: {
  onSuccessCallbackHandler?(): any;
}) {
  const {
    handlers: { changePasswordHandler, getCurrentProfileHandler },
  } = useContext(AppContext);
  const onSubmitHandler = (values, props) => {
    if (values?.password !== values?.confirmation) {
      props?.setFieldError(
        "confirmation",
        "Your password and confirmation password do not match.",
      );
      return;
    }
    changePasswordHandler(values, {
      onSuccess() {
        getCurrentProfileHandler();
        if (typeof onSuccessCallbackHandler === "function") {
          onSuccessCallbackHandler();
        }
      },
    });
  };
  return (
    <Formik onSubmit={onSubmitHandler} {...ChangePasswordFormik}>
      <Form className={"flex flex-col gap-3"}>
        <MyPasswordInput
          name={"old_password"}
          label={"Current password"}
          isRequired
          placeholder={"*****"}
        />
        <MyPasswordInput
          name={"password"}
          label={"New password"}
          isRequired
          placeholder={"*****"}
        />
        <MyPasswordInput
          name={"confirmation"}
          label={"Confirm password"}
          isRequired
          placeholder={"*****"}
        />
        <MyButton name={"Change Password"} type={"submit"} />
      </Form>
    </Formik>
  );
}

export default ChangePasswordForm;
