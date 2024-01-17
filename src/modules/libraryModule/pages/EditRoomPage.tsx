import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { AppContext } from "context";
import { PageTemplate } from "templates";
import { ParamsStringEnum } from "interfaces";
import { FormSubmitButtonsComponent, MyTextField } from "components";

import { RoomFormikValue } from "../helpers";
import { RoomDataContext } from "../context";

function EditRoomPage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(RoomDataContext);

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
        navigate(PageLinks.room.list);
      },
    });
  };
  return (
    <PageTemplate
      title={editID ? "Edit Room" : "Add Room"}
      breadcrumb={[
        {
          name: "Setup",
        },
        {
          name: "Library",
        },
        {
          name: "Room",
        },
        {
          name: editID ? "Edit" : "Create",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={RoomFormikValue.initialValues(editID && details)}
        validationSchema={RoomFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <div className={"grid grid-cols-3 "}>
                <MyTextField
                  name={"name"}
                  label={"Name"}
                  placeholder={"eg: Room 1"}
                />
              </div>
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

export default EditRoomPage;
