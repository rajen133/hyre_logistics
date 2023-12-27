import React, { useContext, useEffect, useMemo, useState } from "react";

import { Formik } from "formik";
import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { FormStepperComponent, FormSubmitButtonsComponent } from "components";
import { useNavigate, useParams } from "react-router-dom";

import { StudentContext } from "../context";
import { StudentFormikValue, StudentFormStepper } from "../helpers";

import {
  AdditionalForm,
  DocumentForm,
  FamilyForm,
  GeneralForm,
} from "../forms";
import {
  AcademicHistoryInterface,
  LocalStorageNameEnum,
  ParamsStringEnum,
  StudentInterface,
} from "interfaces";
import { OptionContext } from "context";
import { useFormSaveHook } from "hooks";

function EditStudentPage() {
  const navigate = useNavigate();
  const { getFormDataHandler, clearFormDataHandler } = useFormSaveHook();
  const params = useParams<ParamsStringEnum>();
  const editID = params.id;
  const {
    studentDetails,
    handlers: { editStudentHandler, getStudentDetailsHandler },
  } = useContext(StudentContext);
  const {
    optionObjects: { yearOptionsObject },
  } = useContext(OptionContext);
  const [activeFormStep, setActiveStep] = useState(0);
  const setActiveStepHandler = (index: number) => {
    if (!(index >= 0 && index < StudentFormStepper.length)) {
      return;
    }
    setActiveStep(index);
  };
  useEffect(() => {
    if (editID) {
      getStudentDetailsHandler(editID);
    }
  }, [editID]);
  const submitHandler = async (values, actions) => {
    editStudentHandler(values, actions, {
      onSuccess(): any {
        clearFormDataHandler(LocalStorageNameEnum.STUDENT_FORM);
        navigate(PageLinks.student.viewStudent);
      },
    });
  };

  const isLastStep = activeFormStep === StudentFormStepper.length - 1;
  const initialValues: StudentInterface = useMemo(() => {
    const getYearAcademicDetails = (): AcademicHistoryInterface => {
      let academicDetails = studentDetails?.academic_histories?.find(
        (e) => yearOptionsObject[e?.year_id]?.status === 1
      );
      if (!academicDetails) {
        academicDetails =
          studentDetails?.academic_histories?.length > 0 &&
          studentDetails?.academic_histories[0];
      }

      return academicDetails;
    };
    const academicDetails = getYearAcademicDetails();
    if (academicDetails?.id) {
      delete academicDetails["id"];
    }
    return {
      ...studentDetails,
      ...academicDetails,
    };
  }, [editID, studentDetails]);

  return (
    <PageTemplate
      transparentBg={true}
      title={editID ? "Edit Student" : "Create Student"}
      breadcrumb={[
        {
          name: "Student",
        },
        {
          name: editID ? "Edit" : "Create",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={StudentFormikValue.initialValues(
          editID
            ? initialValues
            : getFormDataHandler(LocalStorageNameEnum.STUDENT_FORM)
        )}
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
                stepperData={StudentFormStepper}
              />
              <div
                className={"col-span-4 bg-white min-h-[40vh] p-5 rounded-md"}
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

export default EditStudentPage;
