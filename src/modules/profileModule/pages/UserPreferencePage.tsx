import React, { useContext } from "react";
import { Form, Formik } from "formik";

import { AppContext } from "context";
import { PageTemplate } from "templates";
import { getWeekendOptionHandler } from "utils";
import {
  DateTypeEum,
  IconTypeEnum,
  LanguageTypeEnum,
  MarkCategoryEnum,
  RoleTypeEnum,
} from "interfaces";
import {
  FormSubmitButtonsComponent,
  MyCheckInput,
  MySelectField,
} from "components";

import { DataContext } from "../context";
import { UserPreferenceFormik } from "../helpers";
import { useAuthorizationHook } from "hooks";

function UserPreferencePage() {
  const {
    state: { profileDetails },
    handlers: { getCurrentProfileHandler },
  } = useContext(AppContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const isAdmin = checkHaveAccess(null, RoleTypeEnum.ADMIN);
  const { editUserPreferenceHandler } = useContext(DataContext);
  const onSubmitHandler = (values) => {
    editUserPreferenceHandler(values, {
      onSuccess() {
        getCurrentProfileHandler();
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
          preference: profileDetails?.preference,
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
                defaultValue={DateTypeEum.ENGLISH}
                label={"AD"}
                name={"preference.0.default_date"}
              />
              <MyCheckInput
                valueMustCheck
                iconType={IconTypeEnum.RADIO}
                defaultValue={DateTypeEum.NEPALI}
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
                defaultValue={DateTypeEum.ENGLISH}
                label={"AD"}
                name={"preference.0.default_datepicker"}
              />
              <MyCheckInput
                valueMustCheck
                iconType={IconTypeEnum.RADIO}
                defaultValue={DateTypeEum.NEPALI}
                label={"BS"}
                name={"preference.0.default_datepicker"}
              />
            </div>
          </div>
          <div className={"grid grid-cols-3 border-b-[1px]  py-4"}>
            <div className={""}>
              <span>Default Date Language</span>
            </div>
            <div className={"flex items-center gap-10 col-span-2"}>
              <MyCheckInput
                valueMustCheck
                iconType={IconTypeEnum.RADIO}
                defaultValue={LanguageTypeEnum.ENGLISH}
                label={"English"}
                name={"preference.0.default_language"}
              />
              <MyCheckInput
                valueMustCheck
                iconType={IconTypeEnum.RADIO}
                defaultValue={LanguageTypeEnum.NEPALI}
                label={"Nepali"}
                name={"preference.0.default_language"}
              />
            </div>
          </div>
          {isAdmin && (
            <>
              <div
                className={"grid grid-cols-3 items-center border-b-[1px] py-4"}
              >
                <div className={""}>
                  <span>Weekend</span>
                </div>
                <div className={"flex items-center gap-10 col-span-2"}>
                  <MySelectField
                    option={{
                      selectOptions: getWeekendOptionHandler(),
                    }}
                    name={"preference.0.weekend"}
                  />
                </div>
              </div>{" "}
              <div className={"grid grid-cols-3  py-4"}>
                <div className={""}>
                  <span>Marks Category</span>
                </div>
                <div className={"flex items-center gap-10 col-span-2"}>
                  <MyCheckInput
                    label={"Theory"}
                    defaultValue={MarkCategoryEnum.THEORY}
                    name={"preference.0.marks_category"}
                  />
                  <MyCheckInput
                    label={"Practical"}
                    defaultValue={MarkCategoryEnum.PRACTICAL}
                    name={"preference.0.marks_category"}
                  />
                  <MyCheckInput
                    label={"CAS (Creativity, activity, service)"}
                    defaultValue={MarkCategoryEnum.CAS}
                    name={"preference.0.marks_category"}
                  />
                </div>
              </div>
            </>
          )}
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
