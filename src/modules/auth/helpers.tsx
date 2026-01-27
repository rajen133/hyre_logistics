export {};

import * as yup from "yup";

export const OtpFormik = {
  initialValue: () => {
    return {
      otp: "",
    };
  },
  validationSchema: yup.object().shape({
    otp: yup
      .string()
      .required("OTP is required")
      .matches(/^[0-9]+$/, "OTP must contain only numbers (0-9)")
      .length(6, "OTP must be exactly 6 digits"),
  }),
};
