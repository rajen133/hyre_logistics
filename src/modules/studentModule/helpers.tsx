import {
  DocumentValuesEnum,
  FamilyInformationValuesEnum,
  GenderTypeEnum,
  GeneralInformationValuesEnum,
  HealthValuesEnum,
  StudentAttributeInterface,
  StudentDocumentInterface,
  StudentFamilyInterface,
  StudentFormAttributeParentNameEnum,
  StudentInterface,
  FormStepperInterface,
  PreferenceInterface,
} from "interfaces";
import * as yup from "yup";
import {
  AssignOptionalSubjectFormInterface,
  AssignOptionalSubjectRowFormInterface,
  AssignStudentDetailsFormInterface,
  StudentAttributeEnum,
  StudentAttributeStatusInterface,
} from "./interfaces";
import { GenderOptionObj, getFullNameHandler, GradeGroupFormik } from "utils";
import { Excel } from "antd-table-saveas-excel";
import { UserTableProfile } from "components";
import { PageLinks } from "routes";
import React from "react";
import moment from "moment";

export const StepperFormValues = {
  generalDetails: (values?: Partial<StudentInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      ...(values?.middle_name ? { middle_name: values?.middle_name } : {}),

      gender: values?.gender || GenderTypeEnum?.MALE,
      first_name: values?.first_name || "",
      last_name: values?.last_name || "",
      ...(values?.name_in_nepali
        ? { name_in_nepali: values?.name_in_nepali }
        : { name_in_nepali: "" }),
      ...(values?.nationality ? { nationality: values?.nationality } : {}),
      ...(values?.dob_bs
        ? { dob_bs: values?.dob_bs }
        : {
            dob_bs: "",
          }),
      ...(values?.dob_ad
        ? { dob_ad: values?.dob_ad }
        : {
            dob_ad: "",
          }),
      ...(values?.contact_no
        ? { contact_no: values?.contact_no }
        : {
            contact_no: "",
          }),
      ...(values?.permanent_address
        ? { permanent_address: values?.permanent_address }
        : { permanent_address: "" }),
      ...(values?.temporary_address
        ? { temporary_address: values?.temporary_address }
        : { temporary_address: "" }),
      ...(values?.blood_group ? { blood_group: values?.blood_group } : {}),
      ...(values?.email ? { email: values?.email } : {}),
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
      ...(values?.house_id ? { house_id: values?.house_id } : {}),
      ...(values?.symbol_no ? { symbol_no: values?.symbol_no } : {}),
      ...(values?.schooling_source
        ? { schooling_source: values?.schooling_source }
        : {}),
      ...(values?.roll_no ? { roll_no: values?.roll_no } : {}),
      ...(values?.admitted_year
        ? { admitted_year: values?.admitted_year }
        : {}),
    };
  },
  familyDetails: (values?: Partial<StudentInterface>) => {
    return {
      families:
        values?.families?.map((e) =>
          StudentFormikValue.familyInitialValue(e),
        ) || [],
    };
  },
  additionalDetails: (values?: Partial<StudentInterface>) => {
    return {
      //emergency
      ...(values?.emergency_contact_person_name
        ? {
            emergency_contact_person_name:
              values?.emergency_contact_person_name,
          }
        : { emergency_contact_person_name: "" }),
      ...(values?.emergency_contact_person_relation
        ? {
            emergency_contact_person_relation:
              values?.emergency_contact_person_relation,
          }
        : { emergency_contact_person_relation: "" }),
      ...(values?.emergency_contact_person_contact_no
        ? {
            emergency_contact_person_contact_no:
              values?.emergency_contact_person_contact_no,
          }
        : { emergency_contact_person_contact_no: "" }),
      // health
      ...(values?.status
        ? { status: values?.status }
        : {
            status: "",
          }),

      disease: values?.disease || [],
      medications: values?.medications || [],
      ...(values?.notes ? { notes: values?.notes } : {}),
    };
  },
  documentDetails: (values?: Partial<StudentInterface>) => {
    return {
      documents:
        values?.documents?.map((e) =>
          StudentFormikValue.documentInitialValue(e),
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
      relationship: values?.relationship,
      ...(values?.email
        ? { email: values?.email }
        : {
            email: "",
          }),
    };
  },
  initialValues: (values?: Partial<StudentInterface>) => {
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
      // middle_name: yup.string(),
      nationality: yup.string().required("Nationality field is required"),
      national_id: yup.string(),
      // name_in_nepali: yup.string().required("Name in nepali field is required"),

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
        .min(10, "Invalid contact")
        .max(10, "Invalid contact")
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
            : field,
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
        .min(10, "Invalid contact")
        .max(10, "Invalid contact")
        .required("The contact no field is required."),

      families: yup.array().of(
        yup.object().shape({
          name: yup.string().required("Name field is required"),
          contact_no: yup
            .string()
            .min(10, "Invalid contact")
            .max(10, "Invalid contact")
            .required("The contact no field is required."),
          email: yup.string().email("Invalid email"),
          relationship: yup.string().required("Relation field is required"),
          // occupation: yup.object().shape({
          //   office_contact_no: yup
          //     .string()
          //     .min(10, "Invalid contact no.")
          //     .max(10, "Invalid contact no."),
          // }),
        }),
      ),
      documents: yup
        .array()
        // .min(1, "At least one document should be upload ")
        .of(
          yup.object().shape({
            document_type_id: yup
              .string()
              .required("Document category is required"),
            document: yup.array(),
          }),
        ),
    })
    .concat(GradeGroupFormik.validationSchema),
};
export const StudentFormStepper: FormStepperInterface[] = [
  {
    name: "Personal Information",
    step: StudentFormAttributeParentNameEnum.GENERAL_INFORMATION,
    formValues: StepperFormValues.generalDetails(),
  },
  {
    name: "Family Information",
    step: StudentFormAttributeParentNameEnum.FAMILY_INFORMATION,
    formValues: StepperFormValues.familyDetails(),
  },
  {
    name: "Health and Emergency Information",
    step: StudentFormAttributeParentNameEnum.HEALTH_AND_EMERGENCY_INFORMATION,
    formValues: StepperFormValues.additionalDetails(),
  },
  {
    name: "Documents",
    step: StudentFormAttributeParentNameEnum.DOCUMENT,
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
    apply_for_all_student: 0,
    ...GradeGroupFormik.initialValue(values),
    students: values?.students || [],
  }),
  validationSchema: yup
    .object()
    .shape({
      year_id: yup.string().required("Year is required"),
      grade_id: yup.string().required("Grade is required"),
      students: yup.array().of(yup.object().shape({})),
    })
    .concat(GradeGroupFormik.validationSchema),
};

export const AssignSubjectFormikValues = {
  rowInitialValues: (
    values: Partial<AssignOptionalSubjectRowFormInterface>,
  ) => ({
    ...values,
  }),
  initialValues: (values?: Partial<AssignOptionalSubjectFormInterface>) => ({
    ...GradeGroupFormik.initialValue(values),
    students: values?.students?.map((e) =>
      AssignSubjectFormikValues.rowInitialValues(e),
    ),
  }),
};

export const generateRollNumberHandler = (
  startSerial: number,
  endSerial: number,
  currentSerial: number,
  prefix: string,
): string => {
  const formattedNumber = currentSerial.toString().padStart(3, "0"); // Ensure 3-digit numerical component
  return prefix ? `${prefix}-${formattedNumber}` : formattedNumber;
};

export class CheckStudentFormAccessClass {
  availableAttribute: Partial<StudentAttributeInterface>;
  isStudent: boolean;
  parentKey: StudentFormAttributeParentNameEnum;
  constructor(
    availableAttribute?: Partial<StudentAttributeInterface>,
    isStudent?: boolean,
    parentKey?: StudentFormAttributeParentNameEnum,
  ) {
    this.availableAttribute = availableAttribute;
    this.isStudent = isStudent;
    this.parentKey = parentKey;
  }
  haveParentValues(parentName: StudentFormAttributeParentNameEnum) {
    if (!this.isStudent) return true;
    return (
      this?.availableAttribute?.fields?.editable?.[parentName]?.length > 0 ||
      false
    );
  }
  haveFieldAccess(
    fieldName:
      | FamilyInformationValuesEnum
      | GeneralInformationValuesEnum
      | DocumentValuesEnum
      | HealthValuesEnum,
    parentName?: StudentFormAttributeParentNameEnum,
  ) {
    if (!this?.isStudent) return true;

    const parentValues =
      this?.availableAttribute?.fields?.editable?.[
        parentName || this?.parentKey
      ];
    if (!parentValues || !parentValues?.length) {
      return false;
    }
    return parentValues?.some((e) => e === fieldName);
  }
}

export const exportStudentHandler = (
  students: StudentInterface[],
  attributeStatus: StudentAttributeStatusInterface,
  preference: PreferenceInterface,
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
        render(renderData, record: StudentInterface, index) {
          return index + 1;
        },
      },
      attributeStatus[StudentAttributeEnum.NAME] && {
        title: "Name",
        dataIndex: "id",
        render(renderData, record: StudentInterface) {
          return getFullNameHandler(record);
        },
      },
      attributeStatus[StudentAttributeEnum.GRADE] && {
        title: "Grade",
        dataIndex: "id",
        render(renderData, record: StudentInterface) {
          let name = record?.grade_id || "";
          if (record?.level_id && preference?.features?.show_level) {
            name = name.concat(` ${record?.level_id}`);
          }
          if (record?.stream_id && preference?.features?.show_level) {
            name = name.concat(` ${record?.stream_id}`);
          }
          if (record?.section_id) {
            name = name.concat(` ${record?.section_id}`);
          }
          return name;
        },
      },

      attributeStatus[StudentAttributeEnum.HOUSE] &&
        preference?.features?.show_house && {
          title: "House",
          dataIndex: "id",
          render(renderData, record: StudentInterface) {
            return record?.house_id || "-";
          },
        },
      attributeStatus[StudentAttributeEnum.ROLL_NO] && {
        title: "Roll No.",
        dataIndex: "id",
        render(renderData, record: StudentInterface) {
          return record?.roll_no || "-";
        },
      },
      attributeStatus[StudentAttributeEnum.NATIONALITY] && {
        title: "Nationality",
        dataIndex: "id",
        render(renderData, record: StudentInterface) {
          return record?.national_id || "-";
        },
      },
      attributeStatus[StudentAttributeEnum.GENDER] && {
        title: "Gender",
        dataIndex: "id",
        render(renderData, record: StudentInterface) {
          return GenderOptionObj?.[record?.gender] || "-";
        },
      },
      attributeStatus[StudentAttributeEnum.TEMPORARY_ADDRESS] && {
        title: "Temporary Address",
        dataIndex: "id",
        render(renderData, record: StudentInterface) {
          return record?.temporary_address || "-";
        },
      },
      attributeStatus[StudentAttributeEnum.PERMANENT_ADDRESS] && {
        title: "Permanent Address",
        dataIndex: "id",
        render(renderData, record: StudentInterface) {
          return record?.permanent_address || "-";
        },
      },
      attributeStatus[StudentAttributeEnum.EMERGENCY_CONTACT_NO] && {
        title: "Emergency Contact",
        dataIndex: "id",
        render(renderData, record: StudentInterface) {
          return record?.emergency_contact_person_contact_no || "-";
        },
      },
      attributeStatus[StudentAttributeEnum.CONTACT] && {
        title: "Contact",
        dataIndex: "id",
        render(renderData, record: StudentInterface) {
          return record?.contact_no || "-";
        },
      },
      attributeStatus[StudentAttributeEnum.DOB] && {
        title: "DOB",
        dataIndex: "id",
        render(renderData, record: StudentInterface) {
          return record?.dob_ad || "-";
        },
      },
      attributeStatus[StudentAttributeEnum.BLOOD_GROUP] && {
        title: "Blood Group",
        dataIndex: "id",
        render(renderData, record: StudentInterface) {
          return record?.blood_group || "-";
        },
      },
    ];

    tableColumns = tableColumns?.filter((e) => e);

    excel.addSheet("students").addColumns(tableColumns).addDataSource(students);
    excel.saveAs(
      `student${new Date().toLocaleTimeString()}.xlsx`,
      "blob",
      true,
    );
  } catch (e) {
    console.log(new Error(e).stack);
  }
};
