import React from "react";
import { useField } from "formik";
import "./styles.css";
import { MyCheckFieldInterface } from "./inputs.interface";
import { IconTypeEnum } from "interfaces";
import { getIconHelper } from "utils";

export default function MyCheckInput({
  label,
  defaultValue,
  iconType,
  inputSize,
  valueMustCheck,
  disabled,
  onChangeCallbackHandler,
  valueTypeBoolean,
  ...props
}: MyCheckFieldInterface) {
  const [field, meta, helpers] = useField(props);
  const isMultiple = Array.isArray(field?.value);
  const haveDefaultValue = typeof defaultValue !== "undefined";
  const radioType = iconType === IconTypeEnum.RADIO;
  let CheckIcon = getIconHelper(IconTypeEnum.CHECK);
  let UnCheckIcon = getIconHelper(IconTypeEnum.UN_CHECK);
  if (iconType === IconTypeEnum.RADIO) {
    CheckIcon = getIconHelper(IconTypeEnum.RADIO);
    UnCheckIcon = getIconHelper(IconTypeEnum.RADIO_CIRCLE);
  }
  if (iconType === "Toggle") {
    CheckIcon = getIconHelper(IconTypeEnum.TOGGLE_ON);
    UnCheckIcon = getIconHelper(IconTypeEnum.TOGGLE_OFF);
  }
  const isSelected = () => {
    let status;
    if (isMultiple) {
      status = field?.value?.some((e) => e == defaultValue);
    } else {
      if (haveDefaultValue) {
        status = defaultValue == field?.value;
      } else {
        if (valueTypeBoolean) {
          status = field?.value;
        } else {
          status = field?.value != 0;
        }
      }
    }

    return status;
  };
  const onClickHandler = () => {
    if (disabled) return;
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
      if (haveDefaultValue) {
        if (!radioType && !valueMustCheck && field?.value === defaultValue) {
          helpers.setValue("");
        } else {
          helpers.setValue(defaultValue);
        }
        if (typeof onChangeCallbackHandler === "function") {
          onChangeCallbackHandler(defaultValue);
        }
      } else {
        if (valueTypeBoolean) {
          helpers.setValue(!isSelected());
        } else {
          helpers.setValue(isSelected() ? 0 : 1);
        }
        if (typeof onChangeCallbackHandler === "function") {
          onChangeCallbackHandler(!isSelected());
        }
      }
    }
  };

  return (
    <div
      className={`flex items-center gap-2 ${
        disabled ? "cursor-not-allowed " : "cursor-pointer"
      }  select-none`}
      onClick={onClickHandler}
    >
      <div
        className={`${
          iconType === "Toggle"
            ? `text-[28px]`
            : `${inputSize == "sm" ? "text-[16px]" : "text-[20px]"}  `
        }`}
      >
        {isSelected() ? (
          <CheckIcon
            data-testid={"check-input-checkbox-icon"}
            className={"text-tBlue"}
          />
        ) : (
          <UnCheckIcon
            data-testid={"check-input-checkbox-icon"}
            className={"text-gray-300"}
          />
        )}
      </div>
      <span
        className={`input_label  ${
          inputSize === "sm"
            ? "text-[12px]"
            : inputSize === "md"
              ? "text-[14px]"
              : "text-[16px]"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
