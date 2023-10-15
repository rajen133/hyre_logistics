import { GradeInterface } from "interfaces";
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

export const AssignSubjectFormikValue = {
  subjectsInitialValues: (
    values?: SubjectDetailsPayloadInterface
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
      subjects: [],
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
          th: yup
            .number()
            .min(0, "invalid")
            .required("Credit Hour (TH) is required"),
          pr: yup
            .number()
            .min(0, "invalid")
            .required("Credit Hour (PR) is required"),
        }),
        pass_marks: yup.object().shape({
          th: yup
            .number()
            .min(0, "invalid")
            .required("Pass Marks (PR)  is required"),
          pr: yup
            .number()
            .min(0, "invalid")
            .required("Pass Marks (PR)  is required"),
        }),
        full_marks: yup.object().shape({
          th: yup
            .number()
            .min(0, "invalid")
            .required("Full Marks (PR)  is required"),
          pr: yup
            .number()
            .min(0, "invalid")
            .required("Full Marks (PR)  is required"),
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
