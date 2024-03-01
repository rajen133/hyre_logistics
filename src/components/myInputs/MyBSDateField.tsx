import React, { useEffect, useState } from "react";

import moment from "moment";
import dot from "dot-object";
import { useField, useFormikContext } from "formik";
import Calendar from "@sbmdkl/nepali-datepicker-reactjs";

import { MyAD_BSDateInterface } from "./inputs.interface";

import "@sbmdkl/nepali-datepicker-reactjs/dist/index.css";
import "./styles.css";
import { DateController } from "services";
import { DateTypeEum, LanguageTypeEnum } from "interfaces";

export default function MyBSDateField({
  label,
  isRequired,
  inputSize,
  adDateFieldName,
  changeCB,
  skipUpdateForAnotherDate,
  abbreviation,
  isNiceToHave,
  maxDate,
  minDate,
  disabled,
  ...props
}: MyAD_BSDateInterface) {
  const { setFieldValue, errors, touched, setFieldTouched, values } =
    useFormikContext<any>();
  const [rerenderKey, setRerenderKey] = useState(0);
  let [field, meta, helpers] = useField(props?.name);
  const haveADError =
    errors?.hasOwnProperty(adDateFieldName) &&
    touched?.hasOwnProperty(adDateFieldName);
  const adErrorMessage: any = dot.pick(adDateFieldName, errors);
  const adFieldName = dot.pick(adDateFieldName, values);
  let isError = (meta?.touched && meta?.error) || haveADError;
  const SystemDateObject = new DateController(
    DateTypeEum.NEPALI,
    LanguageTypeEnum.ENGLISH,
  );
  const setBsDateAsPerAdDate = () => {
    const adDateValue: any = String(adFieldName);
    const bsDate = SystemDateObject.getBSDate(adDateValue);
    helpers?.setValue(bsDate);
    setRerenderKey((e) => e + 1);
  };
  useEffect(() => {
    if (!field?.value && adFieldName) {
      setBsDateAsPerAdDate();
    } else {
      setRerenderKey((e) => e + 1);
    }
  }, [adFieldName]);

  const onDateSelectHandler = async ({ bsDate, adDate }) => {
    try {
      if (disabled) return;
      helpers?.setValue(bsDate);
      if (adDateFieldName) {
        setFieldTouched(adDateFieldName, true);
      }
      if (adDateFieldName && !skipUpdateForAnotherDate) {
        await setFieldValue(
          adDateFieldName,
          moment(adDate).format("YYYY-MM-DD"),
        );
      }
      typeof changeCB === "function" && changeCB(adDate);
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
        key={rerenderKey}
        className={`input_style  w-full rounded-md border-gray-200 border-2 outline-none  ${
          isError && "border-red-500"
        }    ${
          inputSize === "sm"
            ? "text-[12px]  h-[30px]"
            : inputSize === "md"
              ? "text-[14px]  min-h-[35px]"
              : "text-[16px] min-h-[40px]"
        } `}
        maxDate={maxDate}
        minDate={minDate}
        language="en"
        placeholder={"YYYY-MM-DD"}
        theme="deepdark"
        defaultDate={field?.value}
        onChange={onDateSelectHandler}
        hideDefaultValue={!field?.value}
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
          * {adErrorMessage?.toString() || meta?.error}
        </span>
      )}
    </div>
  );
}
