import type { FieldConfig } from "formik";
import React from "react";
import { ISelectOption } from "interfaces";
export type SizeType = "small" | "middle" | "large";
type FormikInputType = React.InputHTMLAttributes<any> & FieldConfig<any>;
export interface IInput extends FormikInputType {
  label?: string;
  isRequired?: boolean;
  inputSize?: SizeType;
  showTime?: boolean;
  inputType?:
    | "text"
    | "date"
    | "password"
    | "search"
    | "text-area"
    | "select"
    | "radio"
    | "checkbox-group"
    | "checkbox";
  options?: ISelectOption[];
  radioOptions?: { label: string; value: any }[];
}
