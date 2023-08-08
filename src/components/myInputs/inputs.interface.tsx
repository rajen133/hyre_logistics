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

type formikSelectInputType = React.SelectHTMLAttributes<HTMLSelectElement> &
  FieldConfig<any> &
  InputInterface;

export interface SelectOptionInterface {
  label: string;
  value?: number | string;
}
export interface MySelectFieldInterface extends formikSelectInputType {
  isClearable?: boolean;
  option: {
    defaultLabel?: string;
    selectOptions: SelectOptionInterface[];
  };
}
