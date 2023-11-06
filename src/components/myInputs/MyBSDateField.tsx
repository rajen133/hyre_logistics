import React, { useEffect } from "react";
import { useField, useFormikContext } from "formik";
import { DatePicker } from "react-nepali-datetime-picker";
import NepaliDate from "nepali-date-converter";
import { MyAD_BSDateInterface } from "./inputs.interface";
import "./styles.css";
import moment from "moment";
import "react-nepali-datetime-picker/dist/style.css";
import { capitalizeAfterSpace } from "../../utils";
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
  const onDateSelectHandler = async (year, month, date) => {
    try {
      month = month > 9 ? month : `0${month}`;
      date = date > 9 ? date : `0${date}`;
      const formattedDate = `${year}-${month}-${date}`;
      helpers?.setValue(formattedDate);
      if (adDateFieldName && !skipUpdateForAnotherDate) {
        // convert it to AD
        const adDate = new NepaliDate(formattedDate).getAD();
        let dateFormat = `${adDate?.year}-${adDate?.month + 1}-${adDate?.date}`;
        await setFieldValue(
          adDateFieldName,
          moment(dateFormat).format("YYYY-MM-DD")
        );
      }
      typeof changeCB === "function" && changeCB(formattedDate);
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
          <div>
            <span>{capitalizeAfterSpace(label)} </span>
            {abbreviation && (
              <span className={"text-[10px]"}>{`(${abbreviation})`}</span>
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
      </div>

      <DatePicker
        calendar={{
          defaultValue: field?.value,
        }}
        defaultValue={field?.value}
        content={"border-gray-500"}
        onDateSelect={(e) => {
          if (e) {
            onDateSelectHandler(
              e?.year?.value,
              e?.month?.value,
              e?.date?.value
            );
          }
        }}
        dateInput={{
          fullWidth: true,
          input: {
            nativeInput: {
              value: field?.value,
              className: `input_style rounded-md border-gray-200 border-2 outline-none  ${
                isError && "border-red-500"
              }    ${
                inputSize === "sm"
                  ? "text-[12px]  h-[30px]"
                  : inputSize === "md"
                  ? "text-[14px]  min-h-[35px]"
                  : "text-[16px] min-h-[40px]"
              }`,
            },
            icon: {
              className: "fill-black outline-0 date-picker-icon  w-full ",
            },
          },
        }}
        lang={"en"}
        modal={{
          modalContentClassName: "text-[12px] date-picker-modal",
          style: {
            backgroundColor: "white",
            borderColor: "gray",
          },
        }}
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
