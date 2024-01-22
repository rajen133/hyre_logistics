import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { AppContext, OptionContext } from "context";
import { PageTemplate } from "templates";
import { FormSubmitButtonsComponent } from "components";
import { ParamsStringEnum } from "interfaces";

import { UserLevelFormikValue } from "../helpers";
import { UserLevelDataContext } from "../context";
import { UserLevelForm } from "../components";

function EditUserLevelPage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const {
    details,
    lists,
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(UserLevelDataContext);
  const {
    handlers: { getUserLevelOptionHandler },
  } = useContext(OptionContext);

  const editID = params.id;

  useEffect(() => {
    (async () => {
      setLoadingState(true);
      await Promise.all([editID && getDetailsHandler(editID)]);
      setLoadingState(false);
    })();
  }, [editID]);

  const submitHandler = async (values, actions) => {
    editDetailsHandler(values, actions, {
      onSuccess(): any {
        getUserLevelOptionHandler();
        navigate(PageLinks.userLevel.list);
      },
    });
  };
  return (
    <PageTemplate
      title={editID ? "Edit User Level" : "Add User Level"}
      breadcrumb={[
        {
          name: "Platform Setting",
        },
        {
          name: "User Level",
        },
        {
          name: editID ? "Edit" : "Add",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={UserLevelFormikValue.initialValues(
          editID
            ? details
            : {
                priority: lists?.length,
              }
        )}
        validationSchema={UserLevelFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <UserLevelForm />
              <FormSubmitButtonsComponent
                submitButton={{
                  isLoading: isSubmitting,
                }}
                isEdit={editID ? true : false}
              />
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}

export default EditUserLevelPage;
