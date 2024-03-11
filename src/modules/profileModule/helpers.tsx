import * as yup from "yup";
import {
  DateTypeEum,
  LanguageTypeEnum,
  PreferenceInterface,
  StatusColorEnum,
  StudentIdCardTemplateEnum,
} from "interfaces";

export const UserPreferenceFormik = {
  initialValues: (values: PreferenceInterface) => ({
    default_date: values?.default_date || DateTypeEum.ENGLISH,
    default_datepicker: values?.default_datepicker || LanguageTypeEnum.ENGLISH,
    default_language: values?.default_language || LanguageTypeEnum.ENGLISH,
    weekend: values?.weekend || [],
    marks_category: values?.marks_category || [],
    student_id_card: {
      template: StudentIdCardTemplateEnum.VERTICAL,
      primary_color: values?.student_id_card?.primary_color || "#019031",
      border_color: values?.student_id_card?.border_color || "#F3B63A",
    },
  }),
  validationSchema: yup.object().shape({}),
};
