import React from "react";
import { useField, useFormikContext } from "formik";
import { MyAD_BSDateInterface } from "./inputs.interface";
import "./styles.css";
import moment from "moment";
import Calendar from "@sbmdkl/nepali-datepicker-reactjs";
import "@sbmdkl/nepali-datepicker-reactjs/dist/index.css";

export default function MyBSDateField({
  label,
  isRequired,
  inputSize,
  adDateFieldName,
  changeCB,
  skipUpdateForAnotherDate,
  abbreviation,
  isNiceToHave,
  ...props
}: MyAD_BSDateInterface) {
  const { setFieldValue } = useFormikContext();
  let [field, meta, helpers] = useField(props?.name);
  let isError = meta?.touched && meta?.error;
  const onDateSelectHandler = async ({ bsDate, adDate }) => {
    try {
      helpers?.setValue(bsDate);
      if (adDateFieldName && !skipUpdateForAnotherDate) {
        await setFieldValue(
          adDateFieldName,
          moment(adDate).format("YYYY-MM-DD")
        );
      }
      typeof changeCB === "function" && changeCB(bsDate);
    } catch (err) {
      helpers.setError("invalid");
    }
  };
  return (
    <div className={`input_container`}>
      {(label || abbreviation) && (
        <div className={"flex items-center justify-between"}>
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
                className={`${
                  isNiceToHave ? "text-blue-500" : "text-red-500"
                } `}
              >
                *
              </span>
            )}
          </label>
        </div>
      )}
      <Calendar
        className={`input_style w-full rounded-md border-gray-200 border-2 outline-none  ${
          isError && "border-red-500"
        }    ${
          inputSize === "sm"
            ? "text-[12px]  h-[30px]"
            : inputSize === "md"
            ? "text-[14px]  min-h-[35px]"
            : "text-[16px] min-h-[40px]"
        }`}
        language="en"
        theme="deepdark"
        value={field?.value}
        onChange={onDateSelectHandler}
      />
      {isError && (
        <span
          className={`input_textError ${
            inputSize === "sm"
              ? "text-[12px]"
              : inputSize === "md"
              ? "text-[14px]"
              : "text-[16px]"
          } `}
        >
          * {meta?.error}
        </span>
      )}
    </div>
  );
}
