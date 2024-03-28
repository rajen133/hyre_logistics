import React, { useContext } from "react";

import { Form, Formik } from "formik";

import { PageTemplate } from "templates";

import { AssignPermissionFormikValue } from "../helpers";
import { UserLevelDataContext } from "../context";
import { AssignPermissionForm } from "../components";
import { AppContext, OptionContext } from "context";

function AssignPermissionPage() {
  const {
    handlers: { getUserLevelOptionHandler },
  } = useContext(OptionContext);
  const { setPermissionDetailsHandler } = useContext(UserLevelDataContext);
  const {
    handlers: { setSuccessState },
  } = useContext(AppContext);

  const submitHandler = async (values: any) => {
    let payload = [];
    Object.keys(values)?.forEach((e) => {
      if (values[e]?.length > 0) {
        payload.push({
          level_id: e,
          business_permissions: values[e],
        });
      }
    });
    setPermissionDetailsHandler(
      { data: payload },
      {
        onSuccess(): any {
          getUserLevelOptionHandler();
          setSuccessState(true, "Permissions updated successfully");
        },
      },
    );
  };
  return (
    <PageTemplate
      title={"Permission"}
      breadcrumb={[
        {
          name: "Platform Setting",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={AssignPermissionFormikValue.initialValues()}
        validationSchema={AssignPermissionFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        <Form className={"flex flex-col gap-5"}>
          <AssignPermissionForm />
        </Form>
      </Formik>
    </PageTemplate>
  );
}

export default AssignPermissionPage;
