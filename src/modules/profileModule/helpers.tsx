import * as yup from "yup";
import { DateTypeEum, LanguageTypeEnum, PreferenceInterface } from "interfaces";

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
      },
    ],
    user_id: values?.user_id,
  }),
  validationSchema: yup.object().shape({
    user_id: yup.string().required("User is required"),
  }),
};
