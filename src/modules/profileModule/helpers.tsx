import * as yup from "yup";
import { DateTypeEum, LanguageTypeEnum, PreferenceInterface } from "interfaces";

export const UserPreferenceFormik = {
  initialValues: (values: {
    preference: PreferenceInterface;
    user_id: string;
  }) => ({
    preference: [
      {
        default_date: values?.preference?.default_date || DateTypeEum.ENGLISH,
        default_datepicker:
          values?.preference?.default_datepicker || LanguageTypeEnum.ENGLISH,
        default_language:
          values?.preference?.default_language || LanguageTypeEnum.ENGLISH,
        weekend: values?.preference?.weekend || [],
        marks_category: values?.preference?.marks_category || [],
      },
    ],
    user_id: values?.user_id,
  }),
  validationSchema: yup.object().shape({
    user_id: yup.string().required("User is required"),
  }),
};
