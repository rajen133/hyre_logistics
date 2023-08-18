import * as yup from "yup";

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
