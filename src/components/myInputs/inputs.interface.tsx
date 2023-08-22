import React from "react";
import { FieldConfig } from "formik";
import { SelectOptionInterface } from "interfaces";

export interface InputInterface {
  label?: string;
  isRequired?: boolean;
  inputSize?: "sm" | "md" | "lg";
}

type formikTextInputType = React.InputHTMLAttributes<HTMLInputElement> &
  FieldConfig<any> &
  InputInterface;

export interface MyTextFieldInterface extends formikTextInputType {}

type formikSelectInputType = React.SelectHTMLAttributes<HTMLSelectElement> &
  FieldConfig<any> &
  InputInterface;

export interface MySelectFieldInterface extends formikSelectInputType {
  isClearable?: boolean;
  option: {
    defaultLabel?: string;
    selectOptions: SelectOptionInterface[];
  };
}

export interface MyCheckFieldInterface extends formikTextInputType {
  defaultValue: string;
}

type formikDocumentType = React.InputHTMLAttributes<HTMLInputElement> &
  FieldConfig<any> &
  InputInterface;
export interface MyUploadDocumentInterface extends formikDocumentType {
  documentType: "image" | "document";
}
