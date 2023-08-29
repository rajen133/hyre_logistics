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
      first_name: values?.first_name,
      middle_name: values?.middle_name,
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
      disease: values?.disease,
      medications: values?.medications,
      notes: values?.notes,
    };
  },
  documentDetails: (values?: StudentInterface) => {
    return {
      documents:
        values?.documents?.map((e) =>
          StudentFormikValue.documentInitialValue(e)
        ) || [],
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
      first_name: "John",
      last_name: "Doe",
      name_in_nepali: "John Doe",
      nationality: "173d7237-323b-448d-b555-0e93e79cc661",
      dob_bs: "2078-12-01",
      gender: 0,
      permanent_address: "Jadibutti",
      temporary_address: "Kathmandu",
      email: "johnedoe07@gmail.com",
      contact_no: "9866123983",
      blood_group: "A-",
      caste_id: "fe9c71ec-00f6-487b-a908-268ee942ad83",
      disability_id: "eae5cbdf-497a-4195-883b-1d8909b607c0",
      mother_tongue: "d6fac439-09f2-4b9e-90dd-38c01ab7df29",
      national_id: "14-55-8997",
      birth_certificate_no: "14-549-879",
      year_id: "92d857d3-f8bd-48dd-ad4b-eee9bb2c62ad",
      grade_id: "37ebf30a-27cf-408e-a2b9-fe4eddae307c",
      section_id: "64ac1062-265f-4eff-9cd1-2fbae2b56c4d",
      house_id: "c63f4ad0-f003-4716-a916-19da2a623734",
      roll_no: "12",
      admitted_year: 2070,
      families: [
        {
          name: "John Doe",
          contact_no: "9866123983",
          email: "johnedoe@gmail.com",
          relationship: "Father",
          occupation: {
            address: "Jadibutti",
          },
        },
      ],
      emergency_contact_person_name: "John",
      emergency_contact_person_relation: "Father",
      emergency_contact_person_contact_no: "9866123983",
      status: 0,
      documents: [
        {
          document_type_id: "0be5615c-880f-48fe-9c92-6d2f7075ca50",
          document: [
            "http://45.115.219.39/file/61541db9-10ef-4847-8f3c-0e8142c6fa18/329cf9fc877dd8cfee0d07fc3912f8c9028cfe5d81eb28cd9de00fb620c37957.jpg",
          ],
        },
      ],
      middle_name: "kumar",
      image:
        "http://45.115.219.39/file/61541db9-10ef-4847-8f3c-0e8142c6fa18/2f62b4ba4514152fe4983901ede62cfe836ee655f9a0005c3789da575724c4f9.jpg",
      dob_ad: "2022-02-15",
    };
  },
  validationSchema: yup.object().shape({
    // general form validation
    first_name: yup.string().required("First name is required"),
    middle_name: yup.string(),
    last_name: yup.string().required("Last name is required"),
    name_in_nepali: yup.string(),
    nationality: yup.string().required("Nationality is required"),

    dob_bs: yup.string(),
    dob_ad: yup.string(),

    // gender: yup.number().required("Gender is required"),
    permanent_address: yup.string(),
    temporary_address: yup.string().required("Temporary address is required"),
    email: yup.string().required("Email is required"),
    contact_no: yup.string().required("Contact is required"),
    blood_group: yup.string(),

    image: yup.string(),

    caste_id: yup.string(),
    disability_id: yup.string(),
    mother_tongue: yup.string(),
    national_id: yup.string(),
    birth_certificate_no: yup.string(),

    // academic details
    year_id: yup.string().required("Year is required"),
    grade_id: yup.string().required("Grade is required"),
    section_id: yup.string(),
    house_id: yup.string(),
    roll_no: yup.string(),
    admitted_year: yup
      .string()
      .min(4, "invalid")
      .max(4, "invalid")
      .required("Admitted year is required"),

    // emergency
    emergency_contact_person_name: yup.string().required("Name is required"),
    emergency_contact_person_relation: yup
      .string()
      .required("Relation is required"),
    emergency_contact_person_contact_no: yup
      .string()
      .required("Contact is required"),

    families: yup.array().of(
      yup.object().shape({
        name: yup.string().required("Name is required"),
        contact_no: yup.string().required("Contact is required"),
        email: yup.string().required("Email required"),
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
