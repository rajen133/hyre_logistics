import React, { useEffect, useState } from "react";
import { useField, useFormikContext } from "formik";
import NepaliDate from "nepali-date-converter";

import { MyAD_BSDateInterface } from "./inputs.interface";
import "./styles.css";
import moment from "moment";

export default function MyAD_BSDateField({
  label,
  isRequired,
  inputSize,
  adDateFieldName,
  bsDateFieldName,
  ...props
}: MyAD_BSDateInterface) {
  const [fieldName, setFieldName] = useState(bsDateFieldName);
  const { values, setFieldValue } = useFormikContext();
  let [field, meta, helpers] = useField(fieldName);
  useEffect(() => {
    if (values[adDateFieldName]) {
      setFieldName(adDateFieldName);
    } else {
      setFieldName(bsDateFieldName);
    }
  }, []);
  let isError = meta.touched && meta.error;
  const setDateType = (type) => {
    setFieldName(type);
  };
  const onChangeHandler = async (e) => {
    try {
      let value = e?.target.value;
      helpers?.setValue(value);
      if (field?.name === adDateFieldName) {
        //  convert it to bs
        value = new Date(value);
        const bsDate = NepaliDate.fromAD(value).getBS();
        let dateFormat = `${bsDate?.year}-${bsDate?.month + 1}-${bsDate?.date}`;

        await setFieldValue(
          bsDateFieldName,
          moment(dateFormat).format("YYYY-MM-DD")
        );
      } else {
        // convert it to ad
        const adDate = new NepaliDate(value).getAD();
        let dateFormat = `${adDate?.year}-${adDate?.month + 1}-${adDate?.date}`;

        await setFieldValue(
          adDateFieldName,
          moment(dateFormat).format("YYYY-MM-DD")
        );
      }
    } catch (err) {
      helpers.setError("invalid");
    }
  };
  return (
    <div className={`input_container`}>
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
          {label}
          {isRequired && <span className={"text-red-500 "}>*</span>}
        </label>
        <div
          className={
            "flex items-center cursor-pointer bg-gray-50 rounded-md overflow-hidden"
          }
        >
          <div
            className={`p-1 px-2 text-[14px]  ${
              field.name === bsDateFieldName ? "bg-blue-500 text-white" : ""
            }`}
            onClick={() => setDateType(bsDateFieldName)}
          >
            BS
          </div>
          <div
            className={`p-1 px-2 text-[14px]  ${
              field.name === adDateFieldName ? "bg-blue-500 text-white" : ""
            }`}
            onClick={() => setDateType(adDateFieldName)}
          >
            AD
          </div>
        </div>
      </div>

      <input
        {...field}
        {...props}
        name={fieldName}
        onChange={onChangeHandler}
        id={props?.name}
        type={"date"}
        className={` input_style hide-date-calendar rounded-md border-gray-200 border-2  ${
          isError && "border-red-500"
        }   ${
          inputSize === "sm"
            ? "text-[12px]  h-[30px]"
            : inputSize === "md"
            ? "text-[14px]  min-h-[35px]"
            : "text-[16px] min-h-[40px]"
        }`}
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
          * {meta.error}
        </span>
      )}
    </div>
  );
}
