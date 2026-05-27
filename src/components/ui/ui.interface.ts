import type { FieldConfig } from "formik";
import type { TextAreaProps } from "antd/es/input";
import type { DatePickerProps } from "antd";
import type { Dayjs } from "dayjs";
import React from "react";
import { CountryType, ISelectOption } from "interfaces";
type InputStatus = "error" | "warning";

export type SizeType = "small" | "middle" | "large";
type FormikInputType = React.InputHTMLAttributes<any> & FieldConfig<any>;
export interface IInput extends FormikInputType {
  label?: string | React.ReactNode;
  isRequired?: boolean;
  inputSize?: SizeType;
  showTime?: DatePickerProps["showTime"];
  otpLength?: number;
  minDate?: string;
  maxDate?: string;
  defaultPickerValue?: Dayjs;
  autoSize?: TextAreaProps["autoSize"]; // text area input to adjust its height.
  variant?: "borderless" | "outlined" | "filled" | "underlined";
  inputType?:
    | "text"
    | "date"
    | "password"
    | "search"
    | "text-area"
    | "select"
    | "radio"
    | "checkbox-group"
    | "otp"
    | "number"
    | "switch"
    | "checkbox"
    | "phone";
  calendarType?: "AD" | "BS";
  phoneCountry?: CountryType;
  phoneCountryOptions?: CountryType[];
  onPhoneCountryChange?: (country: CountryType) => void;
  allowPhoneCountryPrefix?: boolean;
  options?: ISelectOption[];
  multiple?: boolean;
  addonBefore?: React.ReactNode;
  addonAfter?: string;
  disabled?: boolean;
  allowHalfStepOnly?: boolean; // only allow .5 after decimal
  integerOnly?: boolean; // restrict number input to integers
  radioOptions?: { label: React.ReactNode; value: any }[];
  allowClear?: boolean; // for select input, allow clearing the selection
  optionLabelProp?: string;
  hideErrorState?: boolean;
  showCount?: boolean;
  customStatus?: InputStatus;
  suffix?: React.ReactNode;
  onChange?: (value: any) => void;
}

export interface IFile extends FormikInputType {
  label?: string;
  isRequired?: boolean;
}
