import React from "react";
import { useField } from "formik";
import { MyTextFieldInterface } from "./inputs.interface";
import "./styles.css";

export default function MyTextField({
  label,
  isRequired,
  ...props
}: MyTextFieldInterface) {
  let [field, meta] = useField(props);
  let isError = meta.touched && meta.error;
  return (
    <div className={`input_container`}>
      <label htmlFor={props?.name} className={`input_label  `}>
        {label}
        {isRequired && <span className={"text-red-500 "}>*</span>}
      </label>
      <input
        {...field}
        {...props}
        id={props?.name}
        className={` input_style rounded-md border-gray-200 border-2  ${
          isError && "border-red-500"
        }`}
      />

      {isError && <span className="input_textError">* {meta.error}</span>}
    </div>
  );
}
