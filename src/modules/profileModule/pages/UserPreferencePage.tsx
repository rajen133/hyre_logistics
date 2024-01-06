import React, { useContext } from "react";
import { Form, Formik } from "formik";

import { AppContext } from "context";
import { PageTemplate } from "templates";
import { FormSubmitButtonsComponent, MySelectField } from "components";
import { getDateTypeOptionHandler, getLanguageTypeOptionHandler } from "utils";

import { DataContext } from "../context";
import { UserPreferenceFormik } from "../helpers";

function UserPreferencePage() {
  const {
    state: { userPreferences, profileDetails },
    handlers: { getUserPreferencesHandler },
  } = useContext(AppContext);
  const { editUserPreferenceHandler } = useContext(DataContext);
  const onSubmitHandler = (values, props) => {
    editUserPreferenceHandler(values, {
      onSuccess() {
        getUserPreferencesHandler();
      },
    });
  };
  const languageOptions = getLanguageTypeOptionHandler();
  const dateLngOptions = getDateTypeOptionHandler();
  return (
    <PageTemplate
      breadcrumb={[
        {
          name: "Profile",
        },
      ]}
      title={"Configure Preference"}
    >
      <Formik
        enableReinitialize
        onSubmit={onSubmitHandler}
        initialValues={UserPreferenceFormik.initialValues({
          ...userPreferences,
          user_id: profileDetails?.id,
        })}
        validationSchema={UserPreferenceFormik.validationSchema}
      >
        <Form className={"flex flex-col gap-5 "}>
          <div className={"grid grid-cols-3 gap-5"}>
            <MySelectField
              option={{
                selectOptions: dateLngOptions,
              }}
              label={"Default Date"}
              name={"preference.0.default_date"}
            />
            <MySelectField
              option={{
                selectOptions: languageOptions,
              }}
              label={"Default Date Picker"}
              name={"preference.0.default_datepicker"}
            />{" "}
            <MySelectField
              option={{
                selectOptions: languageOptions,
              }}
              label={"Default Date Language"}
              name={"preference.0.default_language"}
            />
          </div>
          <FormSubmitButtonsComponent
            submitButton={{
              title: "Save",
            }}
          />
        </Form>
      </Formik>
    </PageTemplate>
  );
}

export default UserPreferencePage;
