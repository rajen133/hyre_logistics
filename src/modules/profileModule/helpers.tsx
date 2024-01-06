import * as yup from "yup";
import {
  DateTypeNum,
  LanguageTypeNum,
  UserPreferenceInterface,
} from "../../interfaces";

export const ChangePasswordFormik = {
  initialValues: {
    old_password: "",
    password: "",
    confirmation: "",
  },
  validationSchema: yup.object().shape({
    old_password: yup.string().required("Old password is required"),
    confirmation: yup.string().required("Confirm password is required"),
    password: yup.string().required("New password is required"),
  }),
};
export const UserPreferenceFormik = {
  initialValues: (values: UserPreferenceInterface) => ({
    preference: values?.preference?.map((e) => {
      return {
        default_date: e?.default_date,
        default_datepicker: e?.default_datepicker,
        default_language: e?.default_language,
      };
    }) || [
      {
        default_date: DateTypeNum.ENGLISH,
        default_datepicker: LanguageTypeNum.ENGLISH,
        default_language: LanguageTypeNum.ENGLISH,
      },
    ],
    user_id: values?.user_id,
  }),
  validationSchema: yup.object().shape({
    user_id: yup.string().required("User is required"),
  }),
};
