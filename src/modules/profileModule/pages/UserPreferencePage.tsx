import React, { useContext } from "react";
import { Form, Formik } from "formik";

import { AppContext } from "context";
import { PageTemplate } from "templates";
import { DateTypeNum, IconTypeEnum, LanguageTypeNum } from "interfaces";
import { FormSubmitButtonsComponent, MyCheckInput } from "components";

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
        <Form className={"flex flex-col "}>
          <div className={"grid grid-cols-3 border-b-[1px] py-4"}>
            <div className={""}>
              <span>Default Date</span>
            </div>
            <div className={"flex items-center gap-10 col-span-2"}>
              <MyCheckInput
                valueMustCheck
                iconType={IconTypeEnum.RADIO}
                defaultValue={DateTypeNum.ENGLISH}
                label={"AD"}
                name={"preference.0.default_date"}
              />
              <MyCheckInput
                valueMustCheck
                iconType={IconTypeEnum.RADIO}
                defaultValue={DateTypeNum.NEPALI}
                label={"BS"}
                name={"preference.0.default_date"}
              />
            </div>
          </div>
          <div className={"grid grid-cols-3 border-b-[1px] py-4"}>
            <div className={""}>
              <span>Default Date Picker</span>
            </div>
            <div className={"flex items-center gap-10 col-span-2"}>
              <MyCheckInput
                valueMustCheck
                iconType={IconTypeEnum.RADIO}
                defaultValue={LanguageTypeNum.ENGLISH}
                label={"AD"}
                name={"preference.0.default_datepicker"}
              />
              <MyCheckInput
                valueMustCheck
                iconType={IconTypeEnum.RADIO}
                defaultValue={LanguageTypeNum.NEPALI}
                label={"BS"}
                name={"preference.0.default_datepicker"}
              />
            </div>
          </div>
          <div className={"grid grid-cols-3  py-4"}>
            <div className={""}>
              <span>Default Date Language</span>
            </div>
            <div className={"flex items-center gap-10 col-span-2"}>
              <MyCheckInput
                valueMustCheck
                iconType={IconTypeEnum.RADIO}
                defaultValue={LanguageTypeNum.ENGLISH}
                label={"English"}
                name={"preference.0.default_language"}
              />
              <MyCheckInput
                valueMustCheck
                iconType={IconTypeEnum.RADIO}
                defaultValue={LanguageTypeNum.NEPALI}
                label={"Nepali"}
                name={"preference.0.default_language"}
              />
            </div>
          </div>
          <div className={"mt-8"}>
            <FormSubmitButtonsComponent
              submitButton={{
                title: "Save",
              }}
            />
          </div>
        </Form>
      </Formik>
    </PageTemplate>
  );
}

export default UserPreferencePage;
