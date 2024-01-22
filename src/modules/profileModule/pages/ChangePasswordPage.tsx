import React, { useContext } from "react";
import { Form, Formik } from "formik";

import { MyButton, MyPasswordInput } from "components";
import { PageTemplate } from "templates";

import { DataContext } from "../context";
import { ChangePasswordFormik } from "../helpers";

function ChangePasswordPage() {
  const { changePasswordHandler } = useContext(DataContext);
  const onSubmitHandler = (values, props) => {
    if (values?.password !== values?.confirmation) {
      props?.setFieldError(
        "confirmation",
        "Your password and confirmation password do not match.",
      );
      return;
    }
    changePasswordHandler(values);
  };
  return (
    <PageTemplate
      breadcrumb={[
        {
          name: "Change Password",
        },
      ]}
      title={"Change Password"}
    >
      <Formik onSubmit={onSubmitHandler} {...ChangePasswordFormik}>
        {({ isSubmitting }) => {
          return (
            <Form className={"grid grid-cols-3 "}>
              <div className={"flex flex-col gap-5"}>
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
                <div>
                  <MyButton
                    name={"Change Password"}
                    type={"submit"}
                    isLoading={isSubmitting}
                  />
                </div>
              </div>
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}

export default ChangePasswordPage;
