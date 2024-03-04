import React, { useContext, useEffect } from "react";

import { Form, Formik } from "formik";

import { PageTemplate } from "templates";
import { AppContext } from "context";

import { StudentAttributeFormik } from "../helpers";
import { AttributeContext } from "../context";
import { StudentAttributeForm } from "../components";
import { FormSubmitButtonsComponent } from "components";
import { IconTypeEnum, StatusColorEnum } from "interfaces";
import { getIconHelper } from "utils";

function StudentAttributeManagementPage() {
  const {
    details,
    getCustomAttributeListHandler,
    handlers: { getDetailsHandler, editDetailsHandler },
  } = useContext(AttributeContext);
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);

  useEffect(() => {
    (async () => {
      setLoadingState(true);
      await Promise.all([getCustomAttributeListHandler(), getDetailsHandler()]);
      setLoadingState(false);
    })();
  }, []);
  const WarningIcon = getIconHelper(IconTypeEnum.WARNING);

  const submitHandler = async (values: any) => {
    let payload = {
      fields: {
        editable: values,
      },
    };
    editDetailsHandler(payload, undefined, {
      onSuccess(): any {},
    });
  };
  return (
    <PageTemplate
      title={"Student Attribute Management"}
      breadcrumb={[
        {
          name: "Platform Setting",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={StudentAttributeFormik.initialValues(
          details?.fields?.editable,
        )}
        validationSchema={StudentAttributeFormik.validationSchema}
        onSubmit={submitHandler}
      >
        <Form className={"flex flex-col gap-5"}>
          <div className={"flex items-start"}>
            <div
              className={`flex p-2 px-4 items-center gap-5 text-black bg-opacity-50 rounded-sm bg-yellow-300`}
            >
              <WarningIcon className={`text-[25px] text-yellow-500`} />
              <div className={"flex-1 text-[16px]"}>
                Checking on the following field enables Students to update their
                profile themselves.
                <br /> Please check the appropriate fields.
              </div>
            </div>
          </div>
          <StudentAttributeForm />

          <FormSubmitButtonsComponent />
        </Form>
      </Formik>
    </PageTemplate>
  );
}

export default StudentAttributeManagementPage;
