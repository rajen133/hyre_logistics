import React, { useContext, useEffect, useState } from "react";

import { Formik } from "formik";
import { OptionContext } from "context";
import { PageTemplate } from "templates";
import { useNavigate } from "react-router-dom";
import { FormSubmitButtonsComponent } from "components";

import { StudentFormikValue, StudentFormStepper } from "../helpers";
import { StudentContext } from "../context";
import { FormStepperComponent } from "../components";
import {
  AdditionalForm,
  GeneralForm,
  FamilyForm,
  DocumentForm,
} from "../forms";

function EditStudentPage() {
  const navigate = useNavigate();
  const {
    handlers: { editStudentHandler },
  } = useContext(StudentContext);
  const [activeFormStep, setActiveStep] = useState(0);
  const {
    handlers: {
      getYearOptionsHandler,
      getHouseOptionsHandler,
      getSubjectOptionsHandler,
      getSectionOptionsHandler,
      getGradeOptionsHandler,
    },
  } = useContext(OptionContext);
  const setActiveStepHandler = (index: number) => {
    if (!(index >= 0 && index < StudentFormStepper.length)) {
      return;
    }
    setActiveStep(index);
  };
  useEffect(() => {
    getYearOptionsHandler();
    getGradeOptionsHandler();
    getHouseOptionsHandler();
    getSectionOptionsHandler();
    getSubjectOptionsHandler();
  }, []);
  const submitHandler = async (values, actions) => {
    editStudentHandler(values, actions, {
      onSuccess(): any {},
    });
  };
  const isLastStep = activeFormStep === StudentFormStepper.length - 1;
  let CurrentForm;
  switch (activeFormStep) {
    case 0:
      CurrentForm = <GeneralForm />;
      break;
    case 1:
      CurrentForm = <FamilyForm />;
      break;
    case 2:
      CurrentForm = <AdditionalForm />;
      break;
    case 3:
      CurrentForm = <DocumentForm />;
      break;
    default:
      CurrentForm = <GeneralForm />;
  }
  return (
    <PageTemplate
      transparentBg={true}
      title={"Create Student"}
      breadcrumb={[
        {
          name: "Student",
        },
        {
          name: "Create",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={StudentFormikValue.initialValues()}
        validationSchema={StudentFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        {({ submitForm }) => {
          return (
            <div className={"flex flex-col gap-2 pb-10"}>
              <FormStepperComponent
                setActiveStep={setActiveStepHandler}
                activeStep={activeFormStep}
              />
              <div
                className={"col-span-4 bg-white min-h-[40vh] p-5 rounded-md"}
              >
                {CurrentForm}
              </div>
              <FormSubmitButtonsComponent
                submitButton={{
                  title: isLastStep ? "Submit" : "Next",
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

export default EditStudentPage;
