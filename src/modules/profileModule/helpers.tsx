import * as yup from "yup";
import {
  DateTypeEum,
  LanguageTypeEnum,
  PreferenceInterface,
  StudentIdCardTemplateEnum,
} from "interfaces";

export const UserPreferenceFormik = {
  initialValues: (
    values: Partial<PreferenceInterface>,
  ): Partial<PreferenceInterface> => ({
    default_date: values?.default_date || DateTypeEum.ENGLISH,
    default_datepicker: values?.default_datepicker || DateTypeEum.ENGLISH,
    default_language: values?.default_language || LanguageTypeEnum.ENGLISH,
    weekend: values?.weekend || [],
    marks_category: values?.marks_category || [],
    minimum_staff_age_requirement: values?.minimum_staff_age_requirement,
    minimum_student_age_requirement: values?.minimum_student_age_requirement,
    student_id_card: {
      template: StudentIdCardTemplateEnum.VERTICAL,
      primary_color: values?.student_id_card?.primary_color || "#019031",
      border_color: values?.student_id_card?.border_color || "#F3B63A",
    },
    features: {
      show_house: values?.features?.show_house || false,
      show_stream: values?.features?.show_stream || false,
      show_level: values?.features?.show_level || false,
    },
    allowed_leave_per_annum: {
      annual_leave: values?.allowed_leave_per_annum?.annual_leave || 0,
      sick_leave: values?.allowed_leave_per_annum?.sick_leave || 0,
    },
    skip_holiday: values?.skip_holiday || false,
  }),
  validationSchema: yup.object().shape({
    allowed_leave_per_annum: yup.object().shape({
      annual_leave: yup.number().min(0, " "),
      sick_leave: yup.number().min(0, " "),
    }),
    minimum_staff_age_requirement: yup.number().min(0, " "),
    minimum_student_age_requirement: yup.number().min(0, " "),
  }),
};
