import React from "react";
import { FieldConfig } from "formik";
import { IconTypeEnum, SelectOptionInterface } from "interfaces";
import { IconType } from "react-icons";

export interface InputInterface {
  label?: string;
  isRequired?: boolean;
  inputSize?: "sm" | "md" | "lg";
}

type formikTextInputType = React.InputHTMLAttributes<HTMLInputElement> &
  FieldConfig<any> &
  InputInterface;

export interface MyTextFieldInterface extends formikTextInputType {
  onChangeCallbackHandler?(values);
}

export interface MyAD_BSDateInterface extends Partial<formikTextInputType> {
  bsDateFieldName?: string;
  adDateFieldName?: string;
  changeCB?(value);
  skipUpdateForAnotherDate?: boolean;
}

type formikSelectInputType = React.SelectHTMLAttributes<HTMLSelectElement> &
  FieldConfig<any> &
  InputInterface;

export interface MySelectFieldInterface extends formikSelectInputType {
  isClearable?: boolean;
  isCreatable?: boolean;
  customStyle?: { width?: string };
  option: {
    defaultLabel?: string;
    selectOptions: SelectOptionInterface[];
    callbackHandler?(value);
  };
}

export interface MyCheckFieldInterface extends formikTextInputType {
  defaultValue?: string | number;
  iconType?: IconTypeEnum.CHECK | IconTypeEnum.RADIO;
}

type formikDocumentType = React.InputHTMLAttributes<HTMLInputElement> &
  FieldConfig<any> &
  InputInterface;
export interface MyUploadDocumentInterface extends formikDocumentType {
  documentType: "image" | "document";
}
type formikTextAreaType = React.InputHTMLAttributes<HTMLTextAreaElement> &
  FieldConfig<any> &
  InputInterface;
export interface MyTextAreaFieldInterface extends formikTextAreaType {}
