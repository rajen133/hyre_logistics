import { GradeInterface, LevelInterface, StreamInterface } from "interfaces";
import * as yup from "yup";
import {
  AssignSubjectPayloadInterface,
  SubjectDetailsPayloadInterface,
} from "./interfaces";

export const GradeFormikValue = {
  initialValues: (values?: GradeInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      name: values?.name || "",
      code: values?.code || "",
      stream_id: values?.stream_id,
      level_id: values?.level_id,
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
      .required("Name is required"),
  }),
};
export const LevelFormikValues = {
  initialValues: (values?: LevelInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      name: values?.name || "",
      grades: values?.grades || [],
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required("Name is required"),
    grades: yup.array().min(1, "Grade is required"),
  }),
};
export const StreamFormikValues = {
  initialValues: (values?: StreamInterface) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      name: values?.name || "",
      level_id: values?.level_id || [],
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required("Name is required"),
    level_id: yup.array().min(1, "Level is required"),
  }),
};

export const AssignSubjectFormikValue = {
  subjectsInitialValues: (
    values?: Partial<SubjectDetailsPayloadInterface>
  ): SubjectDetailsPayloadInterface => {
    return {
      subject_id: values?.subject_id,
      code: values?.code,
      credit_hour: {
        th: values?.credit_hour?.th,
        pr: values?.credit_hour?.pr,
      },
      pass_marks: {
        th: values?.pass_marks?.th,
        pr: values?.pass_marks?.pr,
      },
      full_marks: {
        th: values?.full_marks?.th,
        pr: values?.full_marks?.pr,
      },
    };
  },
  initialValues: (
    values?: Partial<AssignSubjectPayloadInterface>
  ): AssignSubjectPayloadInterface => {
    return {
      grade_id: values?.grade_id,
      year_id: values?.year_id,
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
        code: yup.string().required("Code is required"),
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
