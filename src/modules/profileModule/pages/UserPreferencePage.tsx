import React, { useContext } from "react";
import { Form, Formik } from "formik";

import { AppContext } from "context";
import { PageTemplate } from "templates";
import { RoleTypeEnum } from "interfaces";
import { FormSubmitButtonsComponent, TabComponent } from "components";

import { DataContext } from "../context";
import { UserPreferenceFormik } from "../helpers";
import { useAuthorizationHook } from "hooks";
import { Outlet } from "react-router-dom";
import { PageLinks } from "routes";

function UserPreferencePage() {
  const {
    state: { profileDetails },
    handlers: { getCurrentProfileHandler },
  } = useContext(AppContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const isAdmin = checkHaveAccess(null, RoleTypeEnum.ADMIN);
  const { editUserPreferenceHandler } = useContext(DataContext);
  const onSubmitHandler = (values: any) => {
    let payload = {
      preference: [values],
      user_id: profileDetails?.entity_id || profileDetails?.id,
    };
    editUserPreferenceHandler(payload, {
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
        initialValues={UserPreferenceFormik.initialValues(
          profileDetails?.preference,
        )}
        validationSchema={UserPreferenceFormik.validationSchema}
      >
        <Form className={"flex flex-col gap-5"}>
          <TabComponent
            tabs={[
              {
                pathName: PageLinks.profile?.preference,
                title: "General",
              },
              isAdmin && {
                pathName: PageLinks.profile?.preference_student_IdCard,
                title: "Student ID Card",
              },
            ]}
          />
          <Outlet />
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
