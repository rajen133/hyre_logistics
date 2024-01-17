import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { PageTemplate } from "templates";
import {
  FormSubmitButtonsComponent,
  FormWrapperComponent,
  MyTextField,
} from "components";
import { ParamsStringEnum, SectionInterface } from "interfaces";

import { SubjectFormikValue } from "../helpers";
import { SubjectContext } from "../context";
import { useNavigate, useParams } from "react-router-dom";
import { PageLinks } from "routes";
import { AppContext } from "context";

function EditSubjectPage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();
  const editID = params.id;

  const {
    subjectDetails,
    subjects,
    handlers: { editSubjectHandler, getSubjectDetailsHandler },
  } = useContext(SubjectContext);
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  useEffect(() => {
    (async () => {
      if (editID) {
        setLoadingState(true);
        await getSubjectDetailsHandler(editID);
        setLoadingState(false);
      }
    })();
  }, [editID]);
  const submitHandler = async (values, actions) => {
    editSubjectHandler(values, actions, {
      onSuccess(payload?: SectionInterface): any {
        navigate(PageLinks.subject.viewSubject);
      },
    });
  };
  return (
    <PageTemplate
      title={editID ? "Edit Subject" : "Create Subject"}
      breadcrumb={[
        {
          name: "Setup",
        },
        {
          name: "Subject",
        },
        {
          name: editID ? "Edit" : "Create",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={SubjectFormikValue.initialValues(
          editID
            ? subjectDetails
            : {
                credit_hour: 4,
                ...(subjects?.length > 0 ? { priority: subjects?.length } : {}),
              }
        )}
        validationSchema={SubjectFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <FormWrapperComponent>
                <div className={"grid grid-cols-2 gap-5"}>
                  <MyTextField
                    isRequired
                    label={"Name"}
                    name={"name"}
                    placeholder={"eg: Compulsory Nepali"}
                  />
                  <MyTextField
                    isRequired
                    label={"Code"}
                    name={"code"}
                    placeholder={"eg: NEP-101"}
                  />
                  <MyTextField
                    isRequired
                    type={"number"}
                    label={"Priority"}
                    name={"priority"}
                    placeholder={"eg: 1"}
                  />
                  <MyTextField
                    isRequired
                    type={"number"}
                    label={"Credit Hour"}
                    name={"credit_hour"}
                    placeholder={"eg: 4"}
                  />
                </div>
              </FormWrapperComponent>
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

export default EditSubjectPage;
