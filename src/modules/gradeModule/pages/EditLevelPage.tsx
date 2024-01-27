import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { useNavigate, useParams } from "react-router-dom";

import {
  FormSubmitButtonsComponent,
  MySelectField,
  MyTextField,
} from "components";
import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { ParamsStringEnum } from "interfaces";
import { decodeGradeOptionsHandler } from "utils";
import { AppContext, OptionContext } from "context";

import { LevelFormikValues } from "../helpers";
import { LevelContext } from "../context";

function EditLevelPage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();
  const {
    lists,
    details,
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(LevelContext);
  const {
    options: { gradeOptions },
  } = useContext(OptionContext);
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const submitHandler = async (values, actions) => {
    editDetailsHandler(values, actions, {
      onSuccess(): any {
        navigate(PageLinks.gradeLevel.list);
      },
    });
  };
  const editID = params?.id;
  useEffect(() => {
    (async () => {
      if (editID) {
        setLoadingState(true);
        getDetailsHandler(editID);
        setLoadingState(false);
      }
    })();
  }, [editID]);

  return (
    <PageTemplate
      title={editID ? "Edit Level" : "Add Level"}
      breadcrumb={[
        {
          name: "Setup",
        },
        {
          name: "Level",
        },
        {
          name: editID ? "Edit" : "Add",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={LevelFormikValues.initialValues(
          editID
            ? details
            : {
                priority: lists?.length,
              }
        )}
        validationSchema={LevelFormikValues.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <div className={"grid grid-cols-2 gap-5"}>
                <MyTextField
                  isRequired
                  label={"Name"}
                  name={"name"}
                  placeholder={"eg: Primary"}
                />
              </div>
              <div className={"grid grid-cols-2 gap-5"}>
                <MySelectField
                  option={{
                    selectOptions: decodeGradeOptionsHandler(gradeOptions),
                  }}
                  isRequired
                  label={"Grades"}
                  name={"grades"}
                />
              </div>
              <FormSubmitButtonsComponent
                isEdit={editID ? true : false}
                submitButton={{
                  isLoading: isSubmitting,
                }}
              />
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}

export default EditLevelPage;
