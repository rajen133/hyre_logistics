import * as yup from "yup";
import { GradeGroupFormFieldInterface } from "interfaces";

export const ChangePasswordFormik = {
  initialValues: {
    old_password: "",
    password: "",
    confirmation: "",
  },
  validationSchema: yup.object().shape({
    old_password: yup.string().required("Current password is required"),
    confirmation: yup.string().required("Confirm password is required"),
    password: yup.string().required("New password is required"),
  }),
};

export const GradeGroupFormik = {
  initialValue: (
    values?: Partial<GradeGroupFormFieldInterface>,
    hideMiscField?: boolean,
  ): Partial<GradeGroupFormFieldInterface> => {
    return {
      ...(values?.year_id ? { year_id: values?.year_id } : {}),
      ...(values?.grade_id ? { grade_id: values?.grade_id } : {}),
      ...(values?.level_id ? { level_id: values?.level_id } : {}),
      ...(values?.section_id ? { section_id: values?.section_id } : {}),
      ...(values?.stream_id ? { stream_id: values?.stream_id } : {}),
      ...(values?.shouldHaveLevelID && !hideMiscField
        ? { shouldHaveLevelID: values?.shouldHaveLevelID }
        : {}),
      ...(values?.shouldHaveStreamID && !hideMiscField
        ? { shouldHaveStreamID: values?.shouldHaveStreamID }
        : {}),
      ...(values?.shouldHaveSectionID && !hideMiscField
        ? { shouldHaveSectionID: values?.shouldHaveSectionID }
        : {}),
    };
  },
  validationSchema: yup.object().shape({
    level_id: yup
      .string()
      .when("shouldHaveLevelID", ([shouldHaveLevelID], schema) => {
        if (shouldHaveLevelID)
          return schema.required("Level field is required");
        return schema;
      }),
    stream_id: yup
      .string()
      .when("shouldHaveStreamID", ([shouldHaveStreamID], schema) => {
        if (shouldHaveStreamID)
          return schema.required("Stream field is required");
        return schema;
      }),
    section_id: yup
      .string()
      .when("shouldHaveSectionID", ([shouldHaveSectionID], schema) => {
        if (shouldHaveSectionID)
          return schema.required("Section field is required");
        return schema;
      }),
    subject_id: yup
      .string()
      .when("shouldHaveSubjectID", ([shouldHaveSectionID], schema) => {
        if (shouldHaveSectionID)
          return schema.required("Subject field is required");
        return schema;
      }),
  }),
};
