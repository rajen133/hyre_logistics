import React, { useContext, useEffect, useState } from "react";

import { Formik } from "formik";
import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { FormSubmitButtonsComponent } from "components";
import { useNavigate, useParams } from "react-router-dom";

import { StudentContext } from "../context";
import { FormStepperComponent } from "../components";
import { StudentFormikValue, StudentFormStepper } from "../helpers";

import {
  AdditionalForm,
  GeneralForm,
  FamilyForm,
  DocumentForm,
} from "../forms";
import { ParamsStringEnum } from "interfaces";

function EditStudentPage() {
  const navigate = useNavigate();
  const params = useParams<ParamsStringEnum>();
  const id = params.id;
  const {
    studentDetails,
    handlers: { editStudentHandler, getStudentDetailsHandler },
  } = useContext(StudentContext);
  const [activeFormStep, setActiveStep] = useState(0);
  const setActiveStepHandler = (index: number) => {
    if (!(index >= 0 && index < StudentFormStepper.length)) {
      return;
    }
    setActiveStep(index);
  };
  useEffect(() => {
    if (id) {
      getStudentDetailsHandler(id);
    }
  }, [id]);
  const submitHandler = async (values, actions) => {
    editStudentHandler(values, actions, {
      onSuccess(): any {
        navigate(PageLinks.student.viewStudent);
      },
    });
  };
  const isLastStep = activeFormStep === StudentFormStepper.length - 1;

  return (
    <PageTemplate
      transparentBg={true}
      title={id ? "Edit Student" : "Create Student"}
      breadcrumb={[
        {
          name: "Student",
        },
        {
          name: id ? "Edit" : "Create",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={StudentFormikValue.initialValues(id && studentDetails)}
        validationSchema={StudentFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        {({ submitForm }) => {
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
                  title: isLastStep ? (id ? "Update" : "Submit") : "Next",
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
