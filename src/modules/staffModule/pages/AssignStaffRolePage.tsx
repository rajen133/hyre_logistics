import React, { useContext } from "react";

import { Form, Formik } from "formik";

import { FormSubmitButtonsComponent } from "components";
import { AppContext, OptionContext } from "context";
import { PageTemplate } from "templates";

import { StaffContext } from "../context";
import { AssignStaffForm } from "../components";
import { AssignStaffRoleFormikValue } from "../helpers";
import { AssignStaffRoleFormInterface } from "../interface";

function AssignStaffRolePage() {
  const {
    handlers: { bulkAssignUserLevelHandler },
  } = useContext(StaffContext);
  const {
    options: { staffOptions },
  } = useContext(OptionContext);
  const {
    state: { profileDetails },
  } = useContext(AppContext);

  const submitHandler = (values) => {
    let payload: Partial<AssignStaffRoleFormInterface[]> = [];
    values?.forEach((e) => {
      if (e?.user_level_id?.length > 0) {
        if (e?.position_id) {
          delete e["position_id"];
        }
        payload.push({
          ...e,
        });
      }
    });
    bulkAssignUserLevelHandler(
      { data: payload },
      {
        onSuccess(payload?: any): any {},
      }
    );
  };
  return (
    <PageTemplate
      title={"Assign User Role"}
      breadcrumb={[
        {
          name: "Staff",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <Formik
          enableReinitialize
          initialValues={AssignStaffRoleFormikValue?.initialValues(
            staffOptions?.map((e) => {
              return {
                staff_id: e?.id,
                user_level_id: e?.user_level_id,
                position_id: e?.position_id,
                tenant_id: profileDetails?.tenant_id,
              };
            })
          )}
          validationSchema={AssignStaffRoleFormikValue?.validationSchema}
          onSubmit={submitHandler}
        >
          {({ values }) => {
            return (
              <Form className={"flex flex-col gap-2"}>
                {values?.length > 0 && (
                  <>
                    <div className={"overflow-x-scroll"}>
                      <AssignStaffForm />
                    </div>
                    <FormSubmitButtonsComponent />
                  </>
                )}
              </Form>
            );
          }}
        </Formik>
      </div>
    </PageTemplate>
  );
}

export default AssignStaffRolePage;
