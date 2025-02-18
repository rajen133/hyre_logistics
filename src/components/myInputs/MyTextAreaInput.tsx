import React from "react";
import { useField } from "formik";
import ReactQuill from "react-quill";
import "./styles.css";
import { MyTextAreaFieldInterface } from "./inputs.interface";

export default function MyTextAreaField({
  label,
  isRequired,
  inputSize,
  isNiceToHave,
  abbreviation,
  type,
  ...props
}: MyTextAreaFieldInterface) {
  const [field, meta, helpers] = useField(props);
  let isError = meta.touched && meta.error;

  return (
    <div className="input_container">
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
          <span>{label} </span>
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
      {type === "text-editor" ? (
        <ReactQuill
          value={field?.value}
          onChange={(value) => {
            helpers?.setTouched(true, true);
            helpers?.setValue(value);
          }}
        />
      ) : (
        <textarea
          id={props?.name}
          className={` input_style h-auto min-h-[40px] rounded-md border-gray-200 border-2  ${
            isError && "border-red-500"
          }   ${
            inputSize === "sm"
              ? "text-[12px] "
              : inputSize === "md"
                ? "text-[14px]"
                : "text-[16px]"
          }`}
          {...field}
          {...props}
          rows={3}
          placeholder={props?.placeholder || "Type here..."}
        />
      )}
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
