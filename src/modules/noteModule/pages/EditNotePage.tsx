import React, { useContext, useEffect } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { AppContext } from "context";
import { Form, Formik } from "formik";
import { PageTemplate } from "templates";
import { FormSubmitButtonsComponent } from "components";
import { ParamsStringEnum } from "interfaces";

import { NoteFormikValues } from "../helpers";
import { NotesContext } from "../context";
import { NotesForm } from "../components";
import { PageLinks } from "routes";

function EditNotePage() {
  const params = useParams<ParamsStringEnum>();
  const editID = params?.id;
  const navigate = useNavigate();
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(NotesContext);

  const submitHandler = async (values: any, actions: any) => {
    editDetailsHandler(values, actions, {
      onSuccess(payload) {
        navigate(PageLinks.notes.list);
      },
    });
  };
  useEffect(() => {
    (async () => {
      if (editID) {
        setLoadingState(true);
        await getDetailsHandler(editID);
        setLoadingState(false);
      }
    })();
  }, [editID]);
  return (
    <PageTemplate
      title={editID ? "Edit Note" : "Create Note"}
      breadcrumb={[
        {
          name: "Note",
        },
        {
          name: editID ? "Edit" : "Add",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={NoteFormikValues.initialValues(editID && details)}
        validationSchema={NoteFormikValues.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <NotesForm />
              <FormSubmitButtonsComponent
                submitButton={{
                  isLoading: isSubmitting,
                }}
                isEdit={!!editID}
              />
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}

export default EditNotePage;
