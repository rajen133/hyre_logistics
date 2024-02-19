import {
  GradeInterface,
  LevelInterface,
  StreamInterface,
  GradeSubjectInterface,
} from "interfaces";
import * as yup from "yup";
import { AssignSubjectPayloadInterface } from "./interfaces";
import { GradeGroupFormik } from "utils";

export const GradeFormikValue = {
  initialValues: (values?: Partial<GradeInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      name: values?.name || "",
      code: values?.code || "",
      stream_ids: values?.stream_ids || [],
      level_ids: values?.level_ids || [],
      show_levels: values?.show_levels || 0,
      show_streams: values?.show_streams || 0,
      subject_wise_attendance: values?.subject_wise_attendance || 0,
    };
  },
  validationSchema: yup.object().shape({
    name: yup
      .string()
      .max(20, "Name should be less than 21 character long")
      .required("Name is required"),
    code: yup
      .string()
      .max(20, "Code should be less than 21 character long")
      .required("Code is required"),
  }),
};
export const LevelFormikValues = {
  initialValues: (values?: Partial<LevelInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      name: values?.name || "",
      grades: values?.grades || [],
      priority: values?.priority,
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required("Name is required"),
  }),
};
export const StreamFormikValues = {
  initialValues: (values?: Partial<StreamInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      name: values?.name || "",
      level_ids: values?.level_ids || [],
      priority: values?.priority,
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required("Name is required"),
    level_ids: yup.array().min(1, "Level is required"),
  }),
};

export const AssignSubjectFormikValue = {
  subjectsInitialValues: (
    values?: Partial<GradeSubjectInterface>
  ): GradeSubjectInterface => {
    return {
      subject_id: values?.subject_id,
      is_optional: values?.is_optional || 0,
      code: {
        th:
          typeof values?.code == "string"
            ? values?.code
            : values?.code?.th || "",
        pr:
          typeof values?.code == "string"
            ? values?.code
            : values?.code?.pr || "",
        cas:
          typeof values?.code == "string"
            ? values?.code
            : values?.code?.cas || "",
      },
      credit_hour: {
        th: values?.credit_hour?.th,
        pr: values?.credit_hour?.pr,
        cas: values?.credit_hour?.cas,
      },
      pass_marks: {
        th: values?.pass_marks?.th,
        pr: values?.pass_marks?.pr,
        cas: values?.pass_marks?.cas,
      },
      full_marks: {
        th: values?.full_marks?.th,
        pr: values?.full_marks?.pr,
        cas: values?.full_marks?.cas,
      },
    };
  },
  initialValues: (values?: Partial<AssignSubjectPayloadInterface>) => {
    return {
      ...GradeGroupFormik.initialValue(values),
      subjects:
        values?.subjects?.length > 0
          ? values?.subjects?.map((e) =>
              AssignSubjectFormikValue?.subjectsInitialValues(e)
            )
          : [],
      copy_previous_field: 1,
    };
  },
  validationSchema: yup.object().shape({
    grade_id: yup.string().required("Name is required"),
    year_id: yup.string().required("Year is required"),
    subjects: yup.array().of(
      yup.object().shape({
        subject_id: yup.string().required("Subject is required"),
        credit_hour: yup.object().shape({
          th: yup.number().min(0, "invalid"),
          pr: yup.number().min(0, "invalid"),
        }),
        pass_marks: yup.object().shape({
          th: yup.number().min(0, "invalid"),
          pr: yup.number().min(0, "invalid"),
        }),
        full_marks: yup.object().shape({
          th: yup.number().min(0, "invalid"),
          pr: yup.number().min(0, "invalid"),
        }),
      })
    ),
  }),
};

export const AssignSectionFormikValue = {
  initialValues: (values?: GradeInterface) => {
    return {
      sections: values?.sections?.map((e) => e?.id),
    };
  },
};
export const ReplicateFormikValue = {
  initialValues: () => {
    return {
      from_year_id: "",
      from_grade_id: "",
      to_year_id: "",
      to_grade_id: "",
    };
  },
  validationSchema: yup.object().shape({
    from_year_id: yup.string().required("Year is required"),
    from_grade_id: yup.string().required("Grade is required"),
    to_year_id: yup.string().required("Year is required"),
    to_grade_id: yup.string().required("Grade is required"),
  }),
};
