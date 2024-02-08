import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { AppContext, OptionContext } from "context";
import { PageTemplate } from "templates";
import { FormSubmitButtonsComponent } from "components";
import { ParamsStringEnum } from "interfaces";

import { BookFormikValue } from "../helpers";
import { BookDataContext } from "../context";
import { BookForm } from "../components";

function EditBookPage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const {
    handlers: { getBookOptionsHandler },
  } = useContext(OptionContext);
  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(BookDataContext);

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
        navigate(PageLinks.book.list);
        getBookOptionsHandler();
      },
    });
  };
  return (
    <PageTemplate
      title={editID ? "Edit Book" : "Add Book"}
      breadcrumb={[
        {
          name: "Book",
        },
        {
          name: editID ? "Edit" : "Add",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={BookFormikValue.initialValues(editID && details)}
        validationSchema={BookFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <BookForm />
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

export default EditBookPage;
