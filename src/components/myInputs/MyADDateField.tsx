import React from "react";
import { useField, useFormikContext } from "formik";
import NepaliDate from "nepali-date-converter";
import DatePicker from "react-datepicker";

import { MyAD_BSDateInterface } from "./inputs.interface";
import "./styles.css";
import moment from "moment";
import { capitalizeAfterSpace } from "../../utils";
import "react-datepicker/dist/react-datepicker.css";

export default function MyADDateField({
  label,
  isRequired,
  inputSize,
  bsDateFieldName,
  changeCB,
  skipUpdateForAnotherDate,
  abbreviation,
  isNiceToHave,
  ...props
}: MyAD_BSDateInterface) {
  const { setFieldValue } = useFormikContext();
  let [field, meta, helpers] = useField(props?.name);
  let isError = meta.touched && typeof meta?.error === "string";
  const onChangeHandler = async (e) => {
    try {
      let value: any = moment(e).format("YYYY-MM-DD");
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
              <span>{capitalizeAfterSpace(label)} </span>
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
        onInputClick={() => helpers?.setTouched(true)}
        isClearable={true}
        clearButtonTitle={"Clear"}
        value={field?.value}
        scrollableYearDropdown
        showMonthDropdown
        showYearDropdown
        onChange={onChangeHandler}
        placeholderText={"YYYY-MM-DD"}
        className={`w-full input_style hide-date-calendar rounded-md border-gray-200 border-2  ${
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
