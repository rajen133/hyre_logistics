import {
  GenderTypeEnum,
  StudentDocumentInterface,
  StudentFamilyInterface,
  StudentInterface,
} from "interfaces";
import * as yup from "yup";
import {
  AssignStudentDetailsFormInterface,
  AssignOptionalSubjectFormInterface,
  AssignOptionalSubjectRowFormInterface,
  FormStepperInterface,
} from "./interfaces";
import { GradeGroupFormik } from "utils";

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

      ...(values?.image ? { image: values?.image } : {}),
      ...(values?.caste_id ? { caste_id: values?.caste_id } : {}),
      ...(values?.disability_id
        ? { disability_id: values?.disability_id }
        : {}),
      ...(values?.mother_tongue
        ? { mother_tongue: values?.mother_tongue }
        : {}),
      ...(values?.national_id ? { national_id: values?.national_id } : {}),
      ...(values?.birth_certificate_no
        ? { birth_certificate_no: values?.birth_certificate_no }
        : {}),
      ...(values?.blood_group ? { blood_group: values?.blood_group } : {}),

      // academic details
      ...GradeGroupFormik.initialValue(values),
      house_id: values?.house_id,
      stream_id: values?.stream,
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
  validationSchema: yup
    .object()
    .shape({
      id: yup.string(),
      // general form validation
      first_name: yup.string().required("First name field is required"),
      last_name: yup.string().required("Last name field is required"),
      middle_name: yup.string(),
      nationality: yup.string().required("Nationality field is required"),
      national_id: yup.string(),
      name_in_nepali: yup.string().required("Name in nepali field is required"),

      // gender: yup.number().required("Gender is required"),
      permanent_address: yup
        .string()
        .required("Permanent address field is required"),
      temporary_address: yup
        .string()
        .required("Residential address field is required"),
      email: yup.string().email("Invalid email"),
      contact_no: yup
        .string()
        .min(10, "Invalid contact no.")
        .max(10, "Invalid contact no.")
        .required("The contact no field is required."),
      blood_group: yup.string(),

      image: yup.string(),

      dob_bs: yup.string().required("Date of birth field is required"),
      dob_ad: yup.string().required("Date of birth field is required"),
      status: yup.string().required("Health status field is required"),

      caste_id: yup.string(),
      disability_id: yup.string(),
      mother_tongue: yup.string(),
      birth_certificate_no: yup.string(),

      // academic details
      year_id: yup.string().when("id", ([id], schema) => {
        if (!id) return schema.required("Year field is required");
        return schema;
      }),
      grade_id: yup.string().when("id", ([id], schema) => {
        if (!id) return schema.required("Grade field is required");
        return schema;
      }),
      house_id: yup.string(),
      roll_no: yup.string(),
      admitted_year: yup
        .string()
        .when("id", ([id], field) =>
          !id
            ? field
                .required("Admitted year field is required")
                .min(4, "Invalid Year")
                .max(4, "Invalid Year")
            : field
        ),
      // emergency
      emergency_contact_person_name: yup
        .string()
        .required("Name field is required"),
      emergency_contact_person_relation: yup
        .string()
        .required("Relation field is required"),
      emergency_contact_person_contact_no: yup
        .string()
        .min(10, "Invalid contact no.")
        .max(10, "Invalid contact no.")
        .required("The contact no field is required."),

      families: yup.array().of(
        yup.object().shape({
          name: yup.string().required("Name field is required"),
          contact_no: yup
            .string()
            .min(10, "Invalid contact no.")
            .max(10, "Invalid contact no.")
            .required("The contact no field is required."),
          email: yup.string().email("Invalid email"),
          relationship: yup.string().required("Relation field is required"),
          occupation: yup.object().shape({
            office_contact_no: yup
              .string()
              .min(10, "Invalid contact no.")
              .max(10, "Invalid contact no."),
          }),
        })
      ),
      documents: yup.array().of(
        yup.object().shape({
          document_type_id: yup
            .string()
            .when("document", ([document], schema) => {
              if (document?.length > 0) {
                return schema.required("Document type field is required");
              }
              return schema;
            }),
          document: yup.array(),
        })
      ),
    })
    .concat(GradeGroupFormik.validationSchema),
};
export const StudentFormStepper: FormStepperInterface[] = [
  {
    name: "Personal Information",
    step: 0,
    formValues: StepperFormValues.generalDetails(),
  },
  {
    name: "Family Information",
    step: 1,
    formValues: StepperFormValues.familyDetails(),
  },
  {
    name: "Health and Emergency Information",
    step: 2,
    formValues: StepperFormValues.additionalDetails(),
  },
  {
    name: "Documents",
    step: 3,
    formValues: StepperFormValues.documentDetails(),
  },
];
export const AssignStudentRollFormikValues = {
  studentFieldInitialValues: (values?: StudentInterface) => {
    return {
      ...values,
    };
  },
  initialValues: (values?: Partial<AssignStudentDetailsFormInterface>) => ({
    type: values?.type || "assign_roll_number",
    prefix: values?.prefix || "",
    autoGenerateRollNo: 0,
    ...GradeGroupFormik.initialValue(values),
    students: values?.students || [],
  }),
  validationSchema: yup
    .object()
    .shape({
      year_id: yup.string().required("Year is required"),
      grade_id: yup.string().required("Grade is required"),
      students: yup
        .array()
        .of(yup.object().shape({}).concat(GradeGroupFormik?.validationSchema)),
    })
    .concat(GradeGroupFormik.validationSchema),
};

export const AssignSubjectFormikValues = {
  rowInitialValues: (
    values: Partial<AssignOptionalSubjectRowFormInterface>
  ) => ({
    ...values,
  }),
  initialValues: (values?: Partial<AssignOptionalSubjectFormInterface>) => ({
    ...GradeGroupFormik.initialValue(values),
    students: values?.students?.map((e) =>
      AssignSubjectFormikValues.rowInitialValues(e)
    ),
  }),
};

export const generateRollNumberHandler = (
  startSerial: number,
  endSerial: number,
  currentSerial: number,
  prefix: string
): string => {
  const formattedNumber = currentSerial.toString().padStart(3, "0"); // Ensure 3-digit numerical component
  return prefix ? `${prefix}-${formattedNumber}` : formattedNumber;
};
