import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { useNavigate, useParams } from "react-router-dom";

import {
  FormSubmitButtonsComponent,
  FormWrapperComponent,
  MyTextField,
} from "components";
import { AppContext } from "context";
import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { ParamsStringEnum, SectionInterface } from "interfaces";

import { SectionFormikValue } from "../helpers";
import { SectionContext } from "../context";

function EditSectionPage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();
  const {
    sectionDetails,
    handlers: { editSectionHandler, getSectionDetailsHandler },
  } = useContext(SectionContext);
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const editID = params.id;
  useEffect(() => {
    (async () => {
      if (editID) {
        setLoadingState(true);
        await getSectionDetailsHandler(editID);
        setLoadingState(false);
      }
    })();
  }, [editID]);

  const submitHandler = async (values, actions) => {
    editSectionHandler(values, actions, {
      onSuccess(payload?: SectionInterface): any {
        navigate(PageLinks.section.viewSection);
      },
    });
  };
  return (
    <PageTemplate
      title={editID ? "Edit Section" : "Create Section"}
      breadcrumb={[
        {
          name: "Section",
        },
        {
          name: editID ? "Edit" : "Create",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={SectionFormikValue.initialValues(
          editID && sectionDetails
        )}
        validationSchema={SectionFormikValue.validationSchema}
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
                    placeholder={"eg: Bhaktapur"}
                  />
                  <MyTextField
                    isRequired
                    label={"Code"}
                    name={"code"}
                    placeholder={"eg: B"}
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

export default EditSectionPage;
