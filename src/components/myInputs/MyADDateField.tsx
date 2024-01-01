import React from "react";

import { useField, useFormikContext } from "formik";
import NepaliDate from "nepali-date-converter";
import DatePicker from "react-date-picker";

import moment from "moment";

import { MyAD_BSDateInterface } from "./inputs.interface";
import "./styles.css";
import "react-date-picker/dist/DatePicker.css";
import "react-calendar/dist/Calendar.css";
export default function MyADDateField({
  label,
  isRequired,
  inputSize,
  bsDateFieldName,
  changeCB,
  skipUpdateForAnotherDate,
  abbreviation,
  isNiceToHave,
  maxDate,
  minDate,
  ...props
}: MyAD_BSDateInterface) {
  const { setFieldValue } = useFormikContext();
  let [field, meta, helpers] = useField(props?.name);
  let isError = meta.touched && typeof meta?.error === "string";
  const onChangeHandler = async (e) => {
    try {
      let value: any = moment(e).format("YYYY-MM-DD");
      if (value > new Date("3000-1-1")) {
        alert("Err");
        return;
      }
      helpers?.setValue(value);
      if (bsDateFieldName && !skipUpdateForAnotherDate) {
        //  convert it to bs
        value = new Date(value);
        const bsDate = NepaliDate.fromAD(value).getBS();
        let dateFormat = `${bsDate?.year}-${bsDate?.month + 1}-${bsDate?.date}`;
        await setFieldValue(
          bsDateFieldName,
          moment(dateFormat).format("YYYY-MM-DD")
        );
      }
      typeof changeCB === "function" && changeCB(value);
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
      <DatePicker
        onFocus={() => helpers?.setTouched(true)}
        format={"y-MM-dd"}
        dayPlaceholder={"DD"}
        monthPlaceholder={"MM"}
        yearPlaceholder={"YYYY"}
        clearIcon={null}
        onChange={onChangeHandler}
        value={field?.value}
        maxDate={
          maxDate ||
          new Date(new Date().setFullYear(new Date().getFullYear() + 5))
        }
        minDate={minDate}
        calendarIcon={null}
        className={`px-2 ad-date-picker ${isError && "border-red-500"} ${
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
