import React, { useContext, useEffect, useMemo, useState } from "react";

import { Formik } from "formik";
import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { FormStepperComponent, FormSubmitButtonsComponent } from "components";
import { useNavigate, useParams } from "react-router-dom";

import { StudentContext } from "../context";
import {
  CheckStudentFormAccessClass,
  StudentFormikValue,
  StudentFormStepper,
} from "../helpers";

import {
  AdditionalForm,
  DocumentForm,
  FamilyForm,
  GeneralForm,
} from "../forms";
import {
  AcademicHistoryInterface,
  ParamsStringEnum,
  RoleTypeEnum,
  StudentFormAttributeParentNameEnum,
  StudentInterface,
} from "interfaces";
import { AppContext, OptionContext } from "context";
import { useAuthorizationHook } from "hooks";

function EditStudentPage() {
  const navigate = useNavigate();
  const params = useParams<ParamsStringEnum>();
  const editID = params.id;
  const {
    studentDetails,
    studentAttribute,
    handlers: {
      editStudentHandler,
      getStudentDetailsHandler,
      getStudentAttributeHandler,
    },
  } = useContext(StudentContext);
  const {
    state: { profileDetails },
    handlers: { getCurrentProfileHandler },
  } = useContext(AppContext);
  const {
    optionObjects: { yearOptionsObject },
  } = useContext(OptionContext);
  const { checkRoleType } = useAuthorizationHook();
  const isStudent = checkRoleType(RoleTypeEnum.STUDENT);
  const checkStudentFormAccessObj = new CheckStudentFormAccessClass(
    studentAttribute,
    isStudent,
  );

  useEffect(() => {
    if (isStudent) {
      getStudentAttributeHandler();
    }
  }, [isStudent]);
  const availableForms = useMemo(() => {
    return StudentFormStepper.filter((e) => {
      return checkStudentFormAccessObj?.haveParentValues(e?.step);
    });
  }, [studentAttribute]);
  const [activeFormStep, setActiveStep] = useState(
    StudentFormAttributeParentNameEnum.GENERAL_INFORMATION,
  );
  useEffect(() => {
    if (availableForms?.length > 0) {
      setActiveStep(availableForms[0]?.step);
    }
  }, [availableForms]);

  const setActiveStepHandler = (index) => {
    setActiveStep(index);
  };
  useEffect(() => {
    if (editID && !isStudent) {
      getStudentDetailsHandler(editID);
    }
  }, [editID, isStudent]);
  const submitHandler = async (details: any, actions: any) => {
    editStudentHandler(details, actions, {
      onSuccess(): any {
        if (isStudent) {
          getCurrentProfileHandler();
          navigate(PageLinks.profile?.profileDetails);
        } else {
          navigate(PageLinks.student.viewStudent);
        }
      },
    });
  };

  const isLastStep = (() => {
    if (!availableForms?.length) {
      return false;
    }
    return (
      availableForms?.[availableForms?.length - 1]?.step === activeFormStep
    );
  })();
  const isFirstStep = (() => {
    if (!availableForms?.length) {
      return true;
    }
    return availableForms?.[0]?.step === activeFormStep;
  })();
  const nextFormKey = (() => {
    const currentFormIndex = availableForms?.findIndex(
      (e) => e?.step == activeFormStep,
    );
    if (currentFormIndex < 0) return null;
    if (currentFormIndex === availableForms?.length - 1) return null;

    return availableForms?.[currentFormIndex + 1]?.step;
  })();
  const prevFormKey = (() => {
    const currentFormIndex = availableForms?.findIndex(
      (e) => e?.step == activeFormStep,
    );
    if (currentFormIndex < 0) return null;

    return availableForms?.[currentFormIndex - 1]?.step;
  })();

  const initialValues: Partial<StudentInterface> = useMemo(() => {
    const getYearAcademicDetails = (): AcademicHistoryInterface => {
      let academicDetails = studentDetails?.academic_histories?.find(
        (e) => yearOptionsObject[e?.year_id]?.status === 1,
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
    if (isStudent) {
      const details = profileDetails?.entity;
      return StudentFormikValue.initialValues({
        id: profileDetails?.entity_id,
        first_name: details?.first_name,
        middle_name: details?.middle_name,
        last_name: details?.last_name,
        name_in_nepali: details?.name_in_nepali,
        nationality: details?.nationality,

        dob_bs: details?.dob_bs,
        dob_ad: details?.dob_ad,

        gender: details?.gender,
        permanent_address: details?.permanent_address,
        temporary_address: details?.temporary_address,
        email: details?.email,
        contact_no: details?.contact_no,
        blood_group: details?.blood_group,

        ...(profileDetails?.image ? { image: profileDetails?.image } : {}),
        ...(details?.caste_id ? { caste_id: details?.caste_id } : {}),
        ...(details?.disability_id
          ? { disability_id: details?.disability_id }
          : {}),
        ...(details?.mother_tongue
          ? { mother_tongue: details?.mother_tongue }
          : {}),
        ...(details?.national_id ? { national_id: details?.national_id } : {}),
        ...(details?.birth_certificate_no
          ? { birth_certificate_no: details?.birth_certificate_no }
          : {}),
        ...(details?.blood_group ? { blood_group: details?.blood_group } : {}),

        house_id: details?.current_grade_details?.house_id,
        grade_id: details?.current_grade_details?.grade_id,
        stream_id: details?.current_grade_details?.stream_id,
        symbol_no: details?.current_grade_details?.symbol_no,
        schooling_source: details?.schooling_source,
        roll_no: details?.current_grade_details?.roll_no,
        emergency_contact_person_name: details?.emergency_contact_person_name,
        emergency_contact_person_relation:
          details?.emergency_contact_person_relation,
        emergency_contact_person_contact_no:
          details?.emergency_contact_person_contact_no,

        // health
        status: details?.status,
        disease: details?.disease || [],
        medications: details?.medications || [],
        notes: details?.notes,
      });
    }
    return {
      ...studentDetails,
      ...academicDetails,
    };
  }, [editID, studentDetails, isStudent]);
  console.log(initialValues);
  const CurrentForm = (() => {
    switch (activeFormStep) {
      case StudentFormAttributeParentNameEnum.GENERAL_INFORMATION:
        return <GeneralForm />;
      case StudentFormAttributeParentNameEnum.FAMILY_INFORMATION:
        return <FamilyForm />;
      case StudentFormAttributeParentNameEnum.HEALTH_AND_EMERGENCY_INFORMATION:
        return <AdditionalForm />;
      case StudentFormAttributeParentNameEnum.DOCUMENT:
        return <DocumentForm />;
      default:
        return <GeneralForm />;
    }
  })();

  return (
    <PageTemplate
      transparentBg={true}
      title={
        isStudent ? "Edit Profile" : editID ? "Edit Student" : "Add Student"
      }
      breadcrumb={[
        !isStudent && {
          name: "Student",
        },
        !isStudent && {
          name: editID ? "Edit" : "Add",
        },
      ]}
    >
      <Formik
        enableReinitialize
        initialValues={StudentFormikValue.initialValues(
          (editID || isStudent) && initialValues,
        )}
        validationSchema={StudentFormikValue.validationSchema}
        onSubmit={submitHandler}
      >
        {({ submitForm }) => {
          return (
            <div className={"flex flex-col gap-2 pb-10"}>
              <FormStepperComponent
                setActiveStep={(key) => setActiveStep(key)}
                activeStep={activeFormStep}
                stepperData={availableForms}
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
                    ? () => setActiveStepHandler(nextFormKey)
                    : submitForm,
                }}
                cancelButton={{
                  title: isFirstStep ? "Cancel" : "Back",
                  handler: isFirstStep
                    ? () => navigate(-1)
                    : () => setActiveStepHandler(prevFormKey),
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
