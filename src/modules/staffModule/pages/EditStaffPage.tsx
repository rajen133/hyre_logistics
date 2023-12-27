import React, { useContext, useEffect, useState } from "react";

import { Formik } from "formik";
import { PageTemplate } from "templates";
import { useNavigate, useParams } from "react-router-dom";
import { FormStepperComponent, FormSubmitButtonsComponent } from "components";

import { StaffFormikValue, StaffFormStepper } from "../helpers";
import { StaffContext } from "../context";
import {
  DocumentForm,
  ExperienceForm,
  GeneralForm,
  HealthForm,
  ProfessionalForm,
  QualificationForm,
} from "../forms";
import { PageLinks } from "routes";
import { LocalStorageNameEnum, ParamsStringEnum } from "interfaces";
import { AppContext } from "context";
import { useFormSaveHook } from "hooks";

function EditStaffPage() {
  const navigate = useNavigate();
  const params = useParams<ParamsStringEnum>();
  const editID = params?.id;
  const { handlers } = useContext(AppContext);
  const {
    staffDetails,
    handlers: { editStaffHandler, getStaffDetailsHandler },
  } = useContext(StaffContext);
  const { getFormDataHandler, clearFormDataHandler } = useFormSaveHook();
  const [activeFormStep, setActiveStep] = useState(0);

  useEffect(() => {
    (async () => {
      handlers?.setLoadingState(true);
      await Promise.all([editID && getStaffDetailsHandler(editID)]);
      handlers?.setLoadingState(false);
    })();
  }, [editID]);

  const setActiveStepHandler = (index: number) => {
    if (!(index >= 0 && index < StaffFormStepper.length)) {
      return;
    }
    setActiveStep(index);
  };
  const submitHandler = async (values, actions) => {
    editStaffHandler(values, actions, {
      onSuccess(): any {
        clearFormDataHandler(LocalStorageNameEnum.STAFF_FORM);
        navigate(PageLinks.staff.viewStaff);
      },
    });
  };
  const isLastStep = activeFormStep === StaffFormStepper.length - 1;
  let CurrentForm;
  switch (activeFormStep) {
    case 0:
      CurrentForm = <GeneralForm />;
      break;
    case 1:
      CurrentForm = <ProfessionalForm />;
      break;
    case 2:
      CurrentForm = <QualificationForm />;
      break;
    case 3:
      CurrentForm = <ExperienceForm />;
      break;
    case 4:
      CurrentForm = <DocumentForm />;
      break;
    case 5:
      CurrentForm = <HealthForm />;
      break;
    default:
      CurrentForm = <GeneralForm />;
  }
  return (
    <PageTemplate
      transparentBg={true}
      title={editID ? "Edit Staff" : "Create Staff"}
      breadcrumb={[
        {
          name: "Staff",
        },
        {
          name: editID ? "Edit" : "Create",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={StaffFormikValue.initialValues(
          editID
            ? staffDetails
            : getFormDataHandler(LocalStorageNameEnum.STAFF_FORM)
        )}
        validationSchema={StaffFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        {({ submitForm }) => {
          return (
            <div className={"flex flex-col gap-2 pb-10 overflow-x-scroll"}>
              <FormStepperComponent
                stepperData={StaffFormStepper}
                setActiveStep={setActiveStepHandler}
                activeStep={activeFormStep}
              />
              <div
                className={
                  "col-span-4 bg-white min-h-[40vh] p-5 rounded-md overflow-x-scroll"
                }
              >
                {CurrentForm}
              </div>
              <FormSubmitButtonsComponent
                submitButton={{
                  title: isLastStep ? (editID ? "Update" : "Submit") : "Next",
                  type: "button",
                  handler: !isLastStep
                    ? () => setActiveStepHandler(activeFormStep + 1)
                    : submitForm,
                }}
                cancelButton={{
                  title: activeFormStep === 0 ? "Cancel" : "Back",
                  handler:
                    activeFormStep === 0
                      ? () => navigate(-1)
                      : () => setActiveStepHandler(activeFormStep - 1),
                }}
              />
            </div>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}

export default EditStaffPage;
