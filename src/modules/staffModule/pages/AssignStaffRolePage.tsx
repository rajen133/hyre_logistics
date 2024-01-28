import React, { useContext } from "react";

import { Form, Formik } from "formik";

import { EmptyMessageComponent, FormSubmitButtonsComponent } from "components";
import { AppContext, OptionContext } from "context";
import { PageTemplate } from "templates";

import { StaffContext } from "../context";
import { AssignStaffForm } from "../components";
import { AssignLevelBulkFormikValue } from "../helpers";
import { AssignLevelFormInterface } from "../interface";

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

  const {
    options: { userLevels },
    optionObjects: { informationOptionsObject, staffOptionsObject },
  } = useContext(OptionContext);

  const submitHandler = (values) => {
    let payload: Partial<AssignLevelFormInterface[]> = [];
    values?.forEach((e) => {
      if (e?.user_level_id?.length > 0) {
        if (e?.position_id) {
          delete e["position_id"];
        }
        e.tenant_id = profileDetails.tenant_id;
        payload.push({
          ...e,
        });
      }
    });
    bulkAssignUserLevelHandler(
      { data: payload },
      {
        onSuccess(payload?: any): any {},
      },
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
      {userLevels.length > 0 ? (
        <div className={"flex flex-col gap-5"}>
          <Formik
            enableReinitialize
            initialValues={AssignLevelBulkFormikValue?.initialValues(
              staffOptions?.map((e) => {
                return {
                  staff_id: e?.id,
                  user_level_id: e?.user_level_id,
                  tenant_id: profileDetails?.tenant_id,
                };
              }),
            )}
            validationSchema={AssignLevelBulkFormikValue?.validationSchema}
            onSubmit={submitHandler}
          >
            {({ values }) => {
              return (
                <Form className={"flex flex-col gap-2"}>
                  {values?.length > 0 && (
                    <>
                      <div className={"overflow-x-scroll"}>
                        <AssignStaffForm
                          informationOptionsObject={informationOptionsObject}
                          staffOptionsObject={staffOptionsObject}
                          userLevels={userLevels}
                        />
                      </div>
                      <FormSubmitButtonsComponent />
                    </>
                  )}
                </Form>
              );
            }}
          </Formik>
        </div>
      ) : (
        <EmptyMessageComponent message="User Levels not found. Please add User Level first" />
      )}
    </PageTemplate>
  );
}

export default AssignStaffRolePage;
