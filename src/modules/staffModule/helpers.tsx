import {
  DocumentInterface,
  FormStepperInterface,
  GenderTypeEnum,
  MaritalStatusEnum,
  StaffInterface,
  StaffProfessionalExperienceInterface,
  StaffQualificationsInterface,
  StaffTrainingInterface,
} from "interfaces";
import * as yup from "yup";
import {
  AssignLevelFormInterface,
  StaffAttributeEnum,
  StaffAttributeInterface,
  StaffTeachingFormDetailsRowInterface,
  StaffTeachingFormInterface,
  TeachingDetailsFormInterface,
  TeachingDetailsRowFormInterface,
} from "./interface";
import { GenderOptionObj, getFullNameHandler, GradeGroupFormik } from "utils";
import { Excel } from "antd-table-saveas-excel";

export const StepperFormValues = {
  generalDetails: (values?: StaffInterface) => {
    return {
      id: values?.id,
      hired_year: values?.hired_year,
      hired_by: values?.hired_by,
      first_name: values?.first_name,
      last_name: values?.last_name,
      middle_name: values?.middle_name,
      name_in_nepali: values?.name_in_nepali,
      gender: values?.gender || GenderTypeEnum.MALE,
      dob_bs: values?.dob_bs,
      dob_ad: values?.dob_ad,
      caste_id: values?.caste_id,
      disability_id: values?.disability_id,
      mother_tongue: values?.mother_tongue,
      nationality: values?.nationality || "",
      citizenship_no: values?.citizenship_no,
      marital_status: values?.marital_status || MaritalStatusEnum.SINGLE,
      contact_no: values?.contact_no,
      email: values?.email,
      staff_type_id: values?.staff_type_id,
      image: values?.image,
      //address
      permanent_address: values?.permanent_address,
      temporary_address: values?.temporary_address,

      // family
      father_name: values?.father_name,
      mother_name: values?.mother_name,
      spouse_name: values?.spouse_name,
      // will_person: values?.will_person,

      // bank details
      bank_id: values?.bank_id,
      account_no: values?.account_no,
      branch: values?.branch,

      // documents details
      license_no: values?.license_no,
      license_issued_date: values?.license_issued_date,
      insurance_no: values?.insurance_no,
      pf_no: values?.pf_no,
      trk_no: values?.trk_no,
      pan_no: values?.pan_no,
      cit_no: values?.cit_no,
    };
  },
  professionalDetails: (values?: StaffInterface) => {
    return {
      // professional Details
      appointed_date: values?.appointed_date || undefined,
      year_id: values?.year_id || undefined,
      appointed_on: values?.appointed_on || undefined,
      promoted_on: values?.promoted_on || undefined,
      promotion_type: values?.promotion_type || undefined,
      level_id: values?.level_id || undefined,
      rank_id: values?.rank_id || undefined,
      position_id: values?.position_id || undefined,
      type: values?.type || undefined,
      previous_grade: values?.previous_grade || undefined,
      current_grade: values?.current_grade || undefined,
      appointed_subject: values?.appointed_subject || undefined,
      major_subject: values?.major_subject || undefined,
    };
  },
  healthDetails: (values?: StaffInterface) => {
    return {
      //emergency
      emergency_contact_person_name:
        values?.emergency_contact_person_name || undefined,
      emergency_contact_person_relation:
        values?.emergency_contact_person_relation || undefined,
      emergency_contact_person_contact_no:
        values?.emergency_contact_person_contact_no || undefined,

      // health
      status: values?.status || undefined,
      disease: values?.disease || [],
      medications: values?.medications || [],
      notes: values?.notes || undefined,
    };
  },
  academicDetails: (values?: Partial<StaffInterface>) => {
    return {
      qualifications:
        values?.qualifications?.map((e) =>
          StaffFormikValue.qualificationsInitialValue(e),
        ) || [],
      trainings:
        values?.trainings?.map((e) =>
          StaffFormikValue.trainingInitialValue(e),
        ) || [],
    };
  },
  experienceDetails: (values?: Partial<StaffInterface>) => ({
    professional_experiences:
      values?.professional_experiences?.map((e) =>
        StaffFormikValue.professionalExperienceInitialValue(e),
      ) || [],
  }),
  documentDetails: (values?: StaffInterface) => {
    return {
      //files
      documents:
        values?.documents?.map((e) =>
          StaffFormikValue.documentInitialValue(e),
        ) || [],
    };
  },
};
export const StaffFormikValue = {
  documentInitialValue: (values?: DocumentInterface) => {
    return {
      document_type_id: values?.document_type_id || undefined,
      document: values?.document || [],
    };
  },
  trainingInitialValue: (values?: StaffTrainingInterface) => {
    return {
      training_type: values?.training_type || undefined,
      training_year: values?.training_year || undefined,
      subject_id: values?.subject_id || undefined,
      duration: values?.duration || undefined,
      from: values?.from || undefined,
      to: values?.to || undefined,

      level_id: values?.level || undefined,
      rank: values?.rank || undefined,
      organizer: values?.organizer || undefined,
    };
  },
  professionalExperienceInitialValue: (
    values?: Partial<StaffProfessionalExperienceInterface>,
  ) => {
    return {
      organization: values?.organization || undefined,
      level_id: values?.level_id || undefined,
      rank_id: values?.rank_id || undefined,
      position_id: values?.position_id || undefined,
      staff_type_id: values?.staff_type_id || undefined,
      from: values?.from || undefined,
      to: values?.to || undefined,
    };
  },
  qualificationsInitialValue: (values?: StaffQualificationsInterface) => {
    return {
      qualification: values?.qualification || undefined,
      university_or_board: values?.university_or_board || undefined,
      passed_year: values?.passed_year || undefined,
      stream_id: values?.stream || undefined,
      division: values?.division || undefined,
    };
  },
  initialValues: (values?: StaffInterface) => {
    return {
      ...StepperFormValues.generalDetails(values),
      ...StepperFormValues.professionalDetails(values),
      ...StepperFormValues.healthDetails(values),
      ...StepperFormValues.academicDetails(values),
      ...StepperFormValues.experienceDetails(values),
      ...StepperFormValues.documentDetails(values),
    };
  },
  validationSchema: yup.object().shape({
    hired_year: yup
      .string()
      .min(4, "invalid")
      .max(4, "invalid")
      .required("The hired year field is required."),
    first_name: yup.string().required("The first name field is required."),
    last_name: yup.string().required("The last name field is required."),
    dob_bs: yup.string().required("The date of birth (BS) field is required."),
    dob_ad: yup.string().required("The date of birth (AD) field is required."),
    permanent_address: yup
      .string()
      .required("The permanent address field is required."),
    temporary_address: yup
      .string()
      .required("The residential address field is required."),
    spouse_name: yup
      .string()
      .nullable()
      .when((values, schema, options) => {
        if (options?.parent?.marital_status === MaritalStatusEnum.MARRIED) {
          return schema.required("Marital status is required");
        }
        return schema;
      }),
    contact_no: yup
      .string()
      .min(10, "Invalid contact number")
      .max(10, "Invalid contact number")
      .required("The contact no field is required."),
    email: yup.string().email("Invalid email"),
    staff_type_id: yup.string().required("The staff type field is required."),
    status: yup.string().required("Health status field is required"),
    appointed_date: yup
      .string()
      .required("The appointed date field is required."),
    emergency_contact_person_name: yup
      .string()
      .required("The name field is required."),
    emergency_contact_person_relation: yup
      .string()
      .required("The relation field is required."),
    emergency_contact_person_contact_no: yup
      .string()
      .min(10, "Invalid contact")
      .max(10, "Invalid contact")
      .required("The contact field is required."),
    position_id: yup.string().required("The position field is required."),
    year_id: yup.string().required("The year field is required."),
    nationality: yup.string().required("Nationality is required"),
    citizenship_no: yup.string().required("Identification number is required"),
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
      }),
    ),
  }),
};
export const TeachingDetailsFormikValues = {
  rowsValues: (values?: Partial<TeachingDetailsRowFormInterface>) => {
    return {
      staff_id: values?.staff_id || "",
      subject_id: values?.subject_id || [],
    };
  },
  initialValues: (values?: Partial<TeachingDetailsFormInterface>) => {
    return {
      ...GradeGroupFormik.initialValue(values),
      class_teacher: values?.class_teacher || "",
      data: values?.data?.map((e) =>
        TeachingDetailsFormikValues.rowsValues(e),
      ) || [TeachingDetailsFormikValues.rowsValues()],
    };
  },
  validationSchema: yup.object().shape({
    data: yup.array().of(
      yup.object().shape({
        staff_id: yup.string().required(""),
        subject_id: yup.array().required(""),
      }),
    ),
  }),
};

export const StaffTeachingDetailsFormikValues = {
  rowsValues: (values?: Partial<StaffTeachingFormDetailsRowInterface>) => {
    return {
      ...GradeGroupFormik.initialValue(values),
      subject_id: values?.subject_id || [],
    };
  },
  initialValues: (values?: Partial<StaffTeachingFormInterface>) => {
    return {
      data: values?.data,
    };
  },
  validationSchema: yup.object().shape({
    data: yup.array().of(
      yup.object().shape({
        subject_id: yup.array().required(" "),
      }),
    ),
  }),
};

export const StaffFormStepper: FormStepperInterface[] = [
  {
    name: "Personal Information",
    step: 0,
    formValues: StepperFormValues.generalDetails(),
  },
  {
    name: "Professional Information",
    step: 1,
    formValues: StepperFormValues.professionalDetails(),
  },
  {
    name: "Qualification and Training",
    step: 2,
    formValues: StepperFormValues.academicDetails(),
  },
  {
    name: "Professional Experience",
    step: 3,
    formValues: StepperFormValues.experienceDetails(),
  },
  {
    name: "Health and Emergency",
    step: 4,
    formValues: StepperFormValues.healthDetails(),
  },
  {
    name: "Documents",
    step: 5,
    formValues: StepperFormValues.documentDetails(),
  },
];
export const AssignUserLevelFormikValues = {
  initialValues: (values?: Partial<AssignLevelFormInterface>) => {
    return {
      user_level_id: values?.user_level_id,
      staff_id: values?.staff_id,
      tenant_id: values?.tenant_id,
    };
  },
  validationSchema: yup.object().shape({
    user_level_id: yup.string().required("User level is required"),
    staff_id: yup.string().required("Staff is required"),
    tenant_id: yup.string().required("Tenant is required"),
  }),
};

export const AssignLevelBulkFormikValue = {
  initialValues: (values?: AssignLevelFormInterface[]) => {
    return (
      values?.map((e) => ({
        user_level_id: e?.user_level_id || "",
        staff_id: e?.staff_id || "",
        tenant_id: e?.staff_id || "",
        position_id: e?.staff_id || "",
      })) || []
    );
  },
  validationSchema: yup.object().shape({}),
};

export const exportStaffHandler = (
  students: StaffInterface[],
  attributeStatus: StaffAttributeInterface,
) => {
  try {
    const excel = new Excel();
    excel.defaultTheadCellStyle = {
      background: "f1f1f1",
      color: "black",
      fontSize: 12,
      bold: true,
      border: true,
      v: "center",
      wrapText: true,
    };

    let tableColumns = [
      {
        title: "S.N",
        dataIndex: "id",
        render(renderData, record: StaffInterface, index) {
          return index + 1;
        },
      },
      attributeStatus?.[StaffAttributeEnum.NAME] && {
        title: "Name",
        dataIndex: "id",
        render(renderData, record: StaffInterface) {
          return getFullNameHandler(record);
        },
      },
      attributeStatus?.[StaffAttributeEnum.EMAIL] && {
        title: "Email",
        dataIndex: "id",

        render(renderData, record: StaffInterface) {
          return record?.email || "-";
        },
      },
      attributeStatus?.[StaffAttributeEnum.USER_LEVEL] && {
        title: "User Role",
        dataIndex: "id",
        render(renderData, record: StaffInterface) {
          return record?.user_level_id || "-";
        },
      },
      attributeStatus?.[StaffAttributeEnum.STAFF_TYPE] && {
        title: "Staff Type",
        dataIndex: "id",
        render(renderData, record: StaffInterface) {
          return record?.staff_type_id || "-";
        },
      },
      attributeStatus?.[StaffAttributeEnum.POSITION] && {
        title: "Position",
        dataIndex: "id",
        render(renderData, record: StaffInterface) {
          return record?.position_id || "-";
        },
      },
      attributeStatus?.[StaffAttributeEnum.EMERGENCY_CONTACT_NO] && {
        title: "Emergency Contact",
        dataIndex: "id",
        render(renderData, record: StaffInterface) {
          return record?.emergency_contact_person_contact_no || "-";
        },
      },
      attributeStatus?.[StaffAttributeEnum.CONTACT_NO] && {
        title: "Contact",
        dataIndex: "id",
        render(renderData, record: StaffInterface) {
          return record?.contact_no || "-";
        },
      },
      attributeStatus?.[StaffAttributeEnum.NATIONALITY] && {
        title: "Nationality",
        dataIndex: "id",
        render(renderData, record: StaffInterface) {
          return record?.nationality || "-";
        },
      },
      attributeStatus?.[StaffAttributeEnum.DOB] && {
        title: "DOB",
        dataIndex: "id",
        render(renderData, record: StaffInterface) {
          return record?.dob_ad || "-";
        },
      },
      attributeStatus?.[StaffAttributeEnum.PERMANENT_ADDRESS] && {
        title: "Permanent Address",
        dataIndex: "id",
        render(renderData, record: StaffInterface) {
          return record?.permanent_address || "-";
        },
      },
      attributeStatus?.[StaffAttributeEnum.TEMPORARY_ADDRESS] && {
        title: "Temporary Address",
        dataIndex: "id",
        render(renderData, record: StaffInterface) {
          return record?.temporary_address || "-";
        },
      },
      attributeStatus?.[StaffAttributeEnum.HIRED_BY] && {
        title: "Hired by",
        dataIndex: "id",
        render(renderData, record: StaffInterface) {
          return record?.hired_by || "-";
        },
      },
      attributeStatus?.[StaffAttributeEnum.POSITION] && {
        title: "Position",
        dataIndex: "id",
        render(renderData, record: StaffInterface) {
          return record?.position_id || "-";
        },
      },
      attributeStatus?.[StaffAttributeEnum.BLOOD_GROUP] && {
        title: "Blood Group",
        dataIndex: "id",
        render(renderData, record: StaffInterface) {
          return record?.blood_group || "-";
        },
      },
      attributeStatus?.[StaffAttributeEnum.CITIZENSHIP_NO] && {
        title: "Citizenship No.",
        dataIndex: "id",
        render(renderData, record: StaffInterface) {
          return record?.citizenship_no || "-";
        },
      },
      attributeStatus?.[StaffAttributeEnum.GENDER] && {
        title: "Gender",
        dataIndex: "id",
        render(renderData) {
          return GenderOptionObj[renderData?.gender] || "-";
        },
      },
    ];

    tableColumns = tableColumns?.filter((e) => e);

    excel.addSheet("staffs").addColumns(tableColumns).addDataSource(students);
    excel.saveAs(`staff-${new Date().toLocaleTimeString()}.xlsx`, "blob", true);
  } catch (e) {
    console.log(new Error(e).stack);
  }
};
