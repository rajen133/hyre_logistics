import React from "react";
import { useField } from "formik";
import "./styles.css";
import { MyCheckFieldInterface } from "./inputs.interface";
import { AiFillCheckCircle, AiOutlineCheckCircle } from "react-icons/ai";

export default function MyCheckInput({
  label,
  defaultValue,
  ...props
}: MyCheckFieldInterface) {
  const [field, meta, helpers] = useField(props);
  const isMultiple = Array.isArray(field?.value);
  const onClickHandler = () => {
    if (isMultiple) {
      let tempField = [...field?.value];
      let isAlready = tempField?.some((e) => e == defaultValue);
      if (isAlready) {
        helpers.setValue(tempField?.filter((e) => e !== defaultValue));
      } else {
        tempField?.push(defaultValue);
        helpers.setValue(tempField);
      }
    } else {
      if (field?.value === defaultValue) {
        helpers.setValue("");
      } else {
        helpers.setValue(defaultValue);
      }
      return;
    }
  };
  const isSelected = () => {
    let status;
    if (isMultiple) {
      status = field?.value?.some((e) => e === defaultValue);
    } else {
      status = defaultValue === field?.value;
    }

    return status;
  };
  return (
    <div
      className={"flex items-center gap-2 cursor-pointer select-none"}
      onClick={onClickHandler}
    >
      <div className={"text-[20px]"}>
        {isSelected() ? (
          <AiFillCheckCircle
            data-testid={"check-input-checkbox-icon"}
            className={"text-tGreen"}
          />
        ) : (
          <AiOutlineCheckCircle
            data-testid={"check-input-checkbox-icon"}
            className={"text-gray-300"}
          />
        )}
      </div>
      <span className={"text-[16px]"}>{label}</span>
    </div>
  );
}
