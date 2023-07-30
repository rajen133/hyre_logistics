import React from "react";
import { FieldConfig } from "formik";

export interface InputInterface {
  label?: string;
  isRequired?: boolean;
}

type formikTextInputType = React.InputHTMLAttributes<HTMLInputElement> &
  FieldConfig<any> &
  InputInterface;

export interface MyTextFieldInterface extends formikTextInputType {}
