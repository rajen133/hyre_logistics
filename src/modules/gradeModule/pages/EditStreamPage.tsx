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
import { decodeGradeLevelOptionsHandler } from "utils";
import { AppContext, OptionContext } from "context";

import { StreamFormikValues } from "../helpers";
import { StreamContext } from "../context";

function EditStreamPage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();
  const {
    lists,
    details,
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(StreamContext);
  const {
    options: { gradeLevelOptions },
  } = useContext(OptionContext);
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const submitHandler = async (values, actions) => {
    editDetailsHandler(values, actions, {
      onSuccess(): any {
        navigate(PageLinks.stream.list);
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
      title={editID ? "Edit Stream" : "Add Stream"}
      breadcrumb={[
        {
          name: "Setup",
        },
        {
          name: "Stream",
        },
        {
          name: editID ? "Edit" : "Add",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={StreamFormikValues.initialValues(
          editID
            ? details
            : {
                priority: lists?.length,
              }
        )}
        validationSchema={StreamFormikValues.validationSchema}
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
                  placeholder={"eg: Management"}
                />
              </div>
              <div className={"grid grid-cols-2 gap-5"}>
                <MySelectField
                  option={{
                    selectOptions:
                      decodeGradeLevelOptionsHandler(gradeLevelOptions),
                  }}
                  isRequired
                  label={"Levels"}
                  name={"level_ids"}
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

export default EditStreamPage;
