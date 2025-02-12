import React, { useContext, useEffect, useState } from "react";

import { Formik } from "formik";
import { PageTemplate } from "templates";
import { useNavigate, useParams } from "react-router-dom";
import { FormSubmitButtonsComponent, FormStepperComponent } from "components";

import { StaffFormikValue, StaffFormStepper } from "../helpers";
import { StaffContext } from "../context";
import {
  GeneralForm,
  HealthForm,
  DocumentForm,
  ExperienceForm,
  QualificationForm,
  ProfessionalForm,
} from "../forms";
import { PageLinks } from "routes";
import { ParamsStringEnum } from "interfaces";
import { AppContext } from "context";

function EditStaffPage() {
  const navigate = useNavigate();
  const params = useParams<ParamsStringEnum>();
  const editID = params?.id;
  const { handlers } = useContext(AppContext);
  const {
    staffDetails,
    handlers: { editStaffHandler, getStaffDetailsHandler },
  } = useContext(StaffContext);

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
  const submitHandler = async (values: any, actions: any) => {
    editStaffHandler(values, actions, {
      onSuccess(): any {
        navigate(PageLinks.staff.viewStaff);
      },
    });
  };
  const isLastStep = activeFormStep === StaffFormStepper.length - 1;
  let CurrentForm: any;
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
    case 5:
      CurrentForm = <DocumentForm />;
      break;
    case 4:
      CurrentForm = <HealthForm />;
      break;
    default:
      CurrentForm = <GeneralForm />;
  }
  return (
    <PageTemplate
      transparentBg={true}
      title={editID ? "Edit Staff" : "Add Staff"}
      breadcrumb={[
        {
          name: "Staff",
        },
        {
          name: editID ? "Edit" : "Add",
        },
      ]}
    >
      <Formik
        validateOnChange={true}
        validateOnMount={true}
        enableReinitialize
        initialValues={StaffFormikValue.initialValues(editID && staffDetails)}
        validationSchema={StaffFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        {({ submitForm, errors }) => {
          return (
            <div className={"flex flex-col gap-2 pb-10 overflow-x-scroll"}>
              <FormStepperComponent
                stepperData={StaffFormStepper}
                setActiveStep={setActiveStepHandler}
                activeStep={activeFormStep}
              />
              <div className={"col-span-4 bg-white p-5 rounded-md"}>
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
