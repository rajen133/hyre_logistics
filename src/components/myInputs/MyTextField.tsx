import React from "react";
import { useField } from "formik";
import { MyTextFieldInterface } from "./inputs.interface";
import "./styles.css";
import { capitalizeAfterSpace } from "utils";

export default function MyTextField({
  label,
  isRequired,
  inputSize,
  isNiceToHave,
  abbreviation,
  onChangeCallbackHandler,
  maxNumber,
  ...props
}: MyTextFieldInterface) {
  let [field, meta, helpers] = useField(props);
  let isError = meta.touched && typeof meta?.error === "string";
  const onChangeHandler = (e) => {
    let value = e?.target?.value;
    if (props?.type === "number") {
      if (value != 0) {
        value = typeof value === "string" ? parseInt(value) : value;
      }
    }
    if (maxNumber < value && props?.type === "number") {
      helpers?.setTouched(true, false);
      helpers?.setError(`should be less than or equal to ${maxNumber}`);
    } else {
      helpers?.setTouched(false, false);
    }
    helpers?.setValue(value, false);

    if (typeof onChangeCallbackHandler === "function") {
      onChangeCallbackHandler(value);
    }
  };
  return (
    <div className={`input_container`}>
      {(label || abbreviation || isRequired || isNiceToHave) && (
        <label
          htmlFor={props?.name}
          className={`input_label  ${
            inputSize === "sm"
              ? "text-[12px]"
              : inputSize === "md"
              ? "text-[14px]"
              : "text-[16px]"
          }`}
        >
          <div>
            {label && <span>{capitalizeAfterSpace(label)} </span>}
            {abbreviation && (
              <span
                className={`  ${
                  inputSize === "sm"
                    ? "text-[10px]"
                    : inputSize === "md"
                    ? "text-[12px]"
                    : "text-[14px]"
                }`}
              >{`(${abbreviation})`}</span>
            )}
          </div>
          {(isRequired || isNiceToHave) && (
            <span
              className={`${isNiceToHave ? "text-blue-500" : "text-red-500"} `}
            >
              *
            </span>
          )}
        </label>
      )}
      <input
        {...field}
        {...props}
        onChange={onChangeHandler}
        id={props?.name}
        className={` input_style rounded-md border-gray-200 border-2  ${
          isError && "border-red-500"
        }   ${
          inputSize === "sm"
            ? "text-[12px]  h-[30px]"
            : inputSize === "md"
            ? "text-[14px]  min-h-[35px]"
            : "text-[16px] min-h-[40px]"
        }`}
      />

      {isError && meta?.error?.trim() && (
        <span
          className={`input_textError ${
            inputSize === "sm"
              ? "text-[12px]"
              : inputSize === "md"
              ? "text-[14px]"
              : "text-[16px]"
          } `}
        >
          * {meta.error}
        </span>
      )}
    </div>
  );
}
