import React, { useContext, useEffect } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { Form, Formik } from "formik";
import { PageTemplate } from "templates";
import {
  FormSubmitButtonsComponent,
  FormWrapperComponent,
  MyTextField,
} from "components";
import { PageLinks } from "routes";
import { AppContext } from "context";
import { HouseInterface, ParamsStringEnum } from "interfaces";

import { HouseFormikValue } from "../helpers";
import { HouseContext } from "../context";

function EditHousePage() {
  const params = useParams<ParamsStringEnum>();
  const navigate = useNavigate();
  const {
    houseDetails,
    handlers: { editHouseHandler, getHouseDetailsHandler },
  } = useContext(HouseContext);
  const editID = params.id;
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const submitHandler = async (values, actions) => {
    editHouseHandler(values, actions, {
      onSuccess(payload?: HouseInterface): any {
        navigate(PageLinks.house.viewHouse);
      },
    });
  };

  useEffect(() => {
    (async () => {
      if (editID) {
        setLoadingState(true);
        await getHouseDetailsHandler(editID);
        setLoadingState(false);
      }
    })();
  }, [editID]);
  return (
    <PageTemplate
      title={editID ? "Edit House" : "Create House"}
      breadcrumb={[
        {
          name: "House",
        },
        {
          name: editID ? "Edit" : "Create",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={HouseFormikValue.initialValues(editID && houseDetails)}
        validationSchema={HouseFormikValue.validationSchema}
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
                    placeholder={"eg: Blue"}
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

export default EditHousePage;
