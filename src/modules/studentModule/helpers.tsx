import {
  GenderTypeEnum,
  StudentDocumentInterface,
  StudentFamilyInterface,
  StudentInterface,
} from "interfaces";
import * as yup from "yup";
import { StudentFormStepperInterface } from "./interfaces";

export const StepperFormValues = {
  generalDetails: (values?: StudentInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      first_name: values?.first_name,
      ...(values?.middle_name ? { middle_name: values?.middle_name } : {}),
      last_name: values?.last_name,
      name_in_nepali: values?.name_in_nepali,
      nationality: values?.nationality,

      dob_bs: values?.dob_bs,
      dob_ad: values?.dob_ad,

      gender: values?.gender || GenderTypeEnum?.MALE,
      permanent_address: values?.permanent_address,
      temporary_address: values?.temporary_address,
      email: values?.email,
      contact_no: values?.contact_no,
      blood_group: values?.blood_group,

      image: values?.image,

      caste_id: values?.caste_id,
      disability_id: values?.disability_id,
      mother_tongue: values?.mother_tongue,
      national_id: values?.national_id,
      birth_certificate_no: values?.birth_certificate_no,

      // academic details
      year_id: values?.year_id,
      grade_id: values?.grade_id,
      section_id: values?.section_id,
      house_id: values?.house_id,
      stream: values?.stream,
      symbol_no: values?.symbol_no,
      schooling_source: values?.schooling_source,
      roll_no: values?.roll_no,
      admitted_year: values?.admitted_year,
    };
  },
  familyDetails: (values?: StudentInterface) => {
    return {
      families: values?.families?.map((e) =>
        StudentFormikValue.familyInitialValue(e)
      ) || [StudentFormikValue.familyInitialValue()],
    };
  },
  additionalDetails: (values?: StudentInterface) => {
    return {
      //emergency
      emergency_contact_person_name: values?.emergency_contact_person_name,
      emergency_contact_person_relation:
        values?.emergency_contact_person_relation,
      emergency_contact_person_contact_no:
        values?.emergency_contact_person_contact_no,

      // health
      status: values?.status,
      disease: values?.disease || [],
      medications: values?.medications || [],
      notes: values?.notes,
    };
  },
  documentDetails: (values?: StudentInterface) => {
    return {
      documents: values?.documents?.map((e) =>
        StudentFormikValue.documentInitialValue(e)
      ) || [StudentFormikValue.documentInitialValue()],
    };
  },
};
export const StudentFormikValue = {
  documentInitialValue: (values?: StudentDocumentInterface) => {
    return {
      document_type_id: values?.document_type_id,
      document: values?.document || [],
    };
  },
  familyInitialValue: (values?: StudentFamilyInterface) => {
    return {
      name: values?.name,
      contact_no: values?.contact_no,
      email: values?.email,
      relationship: values?.relationship,

      occupation: {
        position: values?.occupation?.position,
        office_name: values?.occupation?.office_name,
        office_contact_no: values?.occupation?.office_contact_no,
        address: values?.occupation?.address,
      },
    };
  },
  initialValues: (values?: StudentInterface) => {
    return {
      ...StepperFormValues.generalDetails(values),
      ...StepperFormValues.additionalDetails(values),
      ...StepperFormValues.documentDetails(values),
      ...StepperFormValues.familyDetails(values),
    };
  },
  validationSchema: yup.object().shape({
    id: yup.string(),
    // general form validation
    first_name: yup.string().required("First name is required"),
    last_name: yup.string().required("Last name is required"),
    middle_name: yup.string(),
    nationality: yup.string().required("Nationality is required"),

    // gender: yup.number().required("Gender is required"),
    permanent_address: yup.string(),
    temporary_address: yup.string().required("Residential address is required"),
    email: yup.string().email("Invalid email").required("Email is required"),
    contact_no: yup
      .string()
      .min(10, "Invalid contact number")
      .required("Contact Number is required"),
    blood_group: yup.string(),

    image: yup.string(),

    caste_id: yup.string(),
    disability_id: yup.string(),
    mother_tongue: yup.string(),
    national_id: yup.string(),
    birth_certificate_no: yup.string(),

    // academic details
    year_id: yup
      .string()
      .when("id", (id, field) => (!id ? field.required("required") : field)),
    grade_id: yup
      .string()
      .when("id", (id, field) => (!id ? field.required("required") : field)),
    section_id: yup.string(),
    house_id: yup.string(),
    roll_no: yup.string(),
    admitted_year: yup
      .string()
      .min(4, "invalid")
      .max(4, "invalid")
      .when("id", (id, field) => (!id ? field.required("required") : field)),
    // emergency
    emergency_contact_person_name: yup.string().required("Name is required"),
    emergency_contact_person_relation: yup
      .string()
      .required("Relation is required"),
    emergency_contact_person_contact_no: yup
      .string()
      .min(10, "Invalid contact number")
      .required("Contact Number is required"),

    families: yup.array().of(
      yup.object().shape({
        name: yup.string().required("Name is required"),
        contact_no: yup
          .string()
          .min(10, "Invalid contact number")
          .required("Contact Number is required"),
        email: yup.string().email("Invalid email").required("Email required"),
        relationship: yup.string().required("Relation is required"),
      })
    ),
    documents: yup.array().of(
      yup.object().shape({
        document_type_id: yup.string().required("Document type is required"),
        document: yup.array().min(1, "Document is required"),
      })
    ),
  }),
};

export const StudentFormStepper: StudentFormStepperInterface[] = [
  {
    name: "General Details",
    placeholder: "student name, email, phone and more",
    step: 0,
    formValues: StepperFormValues.generalDetails(),
  },
  {
    name: "Family Information",
    placeholder: "parent contact and professional details",
    step: 1,
    formValues: StepperFormValues.familyDetails(),
  },
  {
    name: "Additional Information",
    placeholder: "student emergency and health status",
    step: 2,
    formValues: StepperFormValues.additionalDetails(),
  },

  {
    name: "Documents",
    placeholder: "student academic documents",
    step: 3,
    formValues: StepperFormValues.documentDetails(),
  },
];
