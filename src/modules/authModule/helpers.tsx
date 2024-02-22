import * as yup from "yup";

export const LoginFormik = {
  initialValues: {
    email: "",
    password: "",
  },
  validationSchema: yup.object().shape({
    email: yup
      .string()
      .email("Invalid email")
      .required("Username or email is required"),
    password: yup.string().required("Password is required"),
  }),
};

export const ForgotPasswordFormik = {
  initialValues: {
    step: 0,
    email: "",
    contact_number: "",
    otp: "",
    password: "",
    confirmation: "",
    via: "phone_number",
  },
  validationSchema: yup.object().shape({
    email: yup.string().required(" "),
    contact_number: yup.string().when("step", ([step], schema) => {
      if (step == 2) return schema.required(" ");
      return schema;
    }),
    otp: yup.string().when("step", ([step], schema) => {
      if (step == 3) return schema.required(" ");
      return schema;
    }),
    password: yup.string().when("step", ([step], schema) => {
      if (step == 4) return schema.required(" ");
      return schema;
    }),
    confirmation: yup.string().when("step", ([step], schema) => {
      if (step == 4) return schema.required(" ");
      return schema;
    }),
  }),
};
