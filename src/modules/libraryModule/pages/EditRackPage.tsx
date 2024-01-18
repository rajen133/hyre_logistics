import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";
import { useNavigate, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { AppContext, OptionContext } from "context";
import { PageTemplate } from "templates";
import { ParamsStringEnum } from "interfaces";
import { decodeRoomOptionsHandler } from "utils";
import {
  FormSubmitButtonsComponent,
  MySelectField,
  MyTextField,
} from "components";

import { RackFormikValue } from "../helpers";
import { RackDataContext } from "../context";

function EditRackPage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const {
    options: { roomOptions },
  } = useContext(OptionContext);
  const {
    details,
    handlers: { editDetailsHandler, getDetailsHandler },
  } = useContext(RackDataContext);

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
        navigate(PageLinks.rack.list);
      },
    });
  };
  return (
    <PageTemplate
      title={editID ? "Edit Rack" : "Add Rack"}
      breadcrumb={[
        {
          name: "Setup",
        },
        {
          name: "Library",
        },
        {
          name: "Rack",
        },
        {
          name: editID ? "Edit" : "Create",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={RackFormikValue.initialValues(editID && details)}
        validationSchema={RackFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        {({ isSubmitting }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <div className={"grid grid-cols-3 items-start gap-5"}>
                <MyTextField
                  isRequired
                  name={"name"}
                  label={"Name"}
                  placeholder={"eg: Rack 1"}
                />
                <MySelectField
                  isRequired
                  name={"room_id"}
                  label={"Room"}
                  option={{
                    selectOptions: decodeRoomOptionsHandler(roomOptions),
                  }}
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

export default EditRackPage;
