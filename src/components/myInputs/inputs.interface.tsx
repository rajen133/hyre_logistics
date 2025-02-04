import React from "react";
import { FieldConfig } from "formik";
import { FileExtension, IconTypeEnum, SelectOptionInterface } from "interfaces";

export interface InputInterface {
  label?: string;
  isRequired?: boolean;
  inputSize?: "sm" | "md" | "lg";
}

type formikTextInputType = React.InputHTMLAttributes<HTMLInputElement> &
  FieldConfig<any> &
  InputInterface;

export interface MyTextFieldInterface extends formikTextInputType {
  abbreviation?: string;
  isNiceToHave?: boolean;
  maxNumber?: number;
  onChangeCallbackHandler?(values);
}
export interface MySearchInputInterface extends InputInterface {
  abbreviation?: string;
  isNiceToHave?: boolean;
  placeholder?: string;
  onChangeCallbackHandler?(values);
}

export interface MyAD_BSDateInterface extends Partial<formikTextInputType> {
  bsDateFieldName?: string;
  adDateFieldName?: string;
  changeCB?(value);
  skipUpdateForAnotherDate?: boolean;
  abbreviation?: string;
  isNiceToHave?: boolean;
  maxDate?: Date;
  minDate?: Date;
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
    callbackHandler?(value: any): any;
  };
  abbreviation?: string;
  isNiceToHave?: boolean;
}

export interface MyCheckFieldInterface extends formikTextInputType {
  defaultValue?: any;
  iconType?: IconTypeEnum.CHECK | IconTypeEnum.RADIO | "Toggle";
  valueMustCheck?: boolean;
  valueTypeBoolean?: boolean;
  onChangeCallbackHandler?(values: any): any;
}

type formikDocumentType = React.InputHTMLAttributes<HTMLInputElement> &
  FieldConfig<any> &
  InputInterface;
export interface MyUploadDocumentInterface extends formikDocumentType {
  documentType: "image" | "document" | "upload_staff_student_profile";
  uploadInputLabel?: string;
  supportedFormat?: FileExtension[];
  onChangeCallback?(value: any): void;
}
type formikTextAreaType = React.InputHTMLAttributes<HTMLTextAreaElement> &
  FieldConfig<any> &
  InputInterface;
export interface MyTextAreaFieldInterface extends formikTextAreaType {
  abbreviation?: string;
  isNiceToHave?: boolean;
  type?: "normal" | "text-editor";
}
