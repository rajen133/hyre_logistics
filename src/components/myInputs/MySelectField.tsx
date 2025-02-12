import React, { useMemo, forwardRef, ForwardedRef } from "react";
import { useField } from "formik";
import Select, { Props } from "react-select";
import CreatableSelect from "react-select/creatable";

import { MySelectFieldInterface } from "./inputs.interface";
import "./styles.css";
import { SelectOptionInterface } from "interfaces";

function MySelectField(
  {
    label,
    option,
    isRequired,
    isClearable,
    inputSize,
    customStyle,
    isCreatable,
    abbreviation,
    isNiceToHave,
    ...props
  }: MySelectFieldInterface,
  ref?: ForwardedRef<any>,
) {
  const [field, meta, helpers] = useField(props);
  let isError = meta.touched && meta.error;

  const isMultiple = Array.isArray(field?.value);
  const selectOptions = useMemo(() => {
    if (!isMultiple) return option?.selectOptions;
    if (field?.value?.length === option?.selectOptions?.length || isCreatable) {
      return [...(option?.selectOptions || [])];
    } else {
      return [{ label: "All", value: "all" }, ...(option?.selectOptions || [])];
    }
  }, [option?.selectOptions, field?.value]);
  const getSelectedValue = () => {
    let value;
    if (isMultiple) {
      if (option?.selectOptions?.length < 1 && field?.value?.length > 0) {
        value = field?.value?.map((e) => {
          return {
            label: e,
            value: e,
          };
        });
      } else {
        value = option?.selectOptions?.filter((e) => {
          return field.value?.some((value) => e?.value == value);
        });
      }
    } else {
      value = option?.selectOptions?.find((e) => {
        return e?.value == field.value;
      });
    }
    return value;
  };
  const onCreateChange = (value: any) => {
    let tempValues = [...field?.value, value];
    helpers?.setValue(isMultiple ? tempValues : value);
  };

  const SelectProps: Props = {
    isClearable: !isClearable,
    isMulti: isMultiple,
    isDisabled: props?.disabled,
    className: "react-select-container",
    classNamePrefix: "custom-react-select",
    styles: {
      control: (provided: any, state: any) => ({
        ...provided,
        border: isError
          ? "2px solid red"
          : state.isFocused
            ? "2px solid #007bff"
            : provided.border,
        borderRadius: "5px",
        boxShadow: "none",
        // height:
        //   inputSize === "sm" ? "30px" : inputSize === "md" ? "35px" : "40px",
        width: customStyle?.width,
        minHeight:
          inputSize === "sm" ? "30px" : inputSize === "md" ? "35px" : "40px",
        borderWidth: "2px",
        borderColor: "#e0e0e0",
        "&:hover": {
          borderColor: "#007bff",
        },
      }),
      valueContainer: (provided: any) => ({
        ...provided,
        padding: "0 10px",
        fontSize:
          inputSize === "sm" ? "12px" : inputSize === "md" ? "14px" : "16px",
      }),
      input: (provided: any) => ({
        ...provided,
        margin: "0px",
        outline: "none",
        boxShadow: "none",
      }),
      placeholder: (provided: any) => ({
        ...provided,
        whiteSpace: "nowrap",
        color: "#cecece",
      }),
      indicatorSeparator: (state: any) => ({
        ...state,
        display: "none",
        padding: "0px 0px",
      }),

      clearIndicator: (state: any) => ({
        ...state,
        padding: "0px 0px",
      }),
      dropdownIndicator: (state: any) => ({
        ...state,
        padding: "0px 5px",
      }),
      indicatorsContainer: (provided: any) => ({
        ...provided,
        padding: "0px 0px",
        // minHeight:
        //   inputSize === "sm" ? "30px" : inputSize === "md" ? "35px" : "40px",
        // height:
        //   inputSize === "sm" ? "30px" : inputSize === "md" ? "35px" : "40px",
      }),
      menuPortal: (base: any) => ({ ...base, zIndex: 9999 }),
    },
    value: field?.value ? getSelectedValue() : isMultiple ? [] : "",
    options: selectOptions?.filter((e) => e),
    name: props.name,
    placeholder:
      option?.defaultLabel || (isMultiple ? "Select options" : "Select option"),
    onChange: (newValue: SelectOptionInterface[] | SelectOptionInterface) => {
      helpers?.setTouched(true, true);
      if (Array.isArray(newValue)) {
        const isAllSelected = newValue?.find((e) => e?.value == "all");
        if (isAllSelected) {
          helpers.setValue(option?.selectOptions?.map((e) => e?.value));
        } else {
          helpers.setValue(newValue?.map((e) => e?.value));
        }

        if (typeof option?.callbackHandler === "function") {
          option?.callbackHandler(newValue?.map((e) => e?.value));
        }
      } else {
        helpers.setValue(newValue?.value || "");
        if (typeof option?.callbackHandler === "function") {
          option?.callbackHandler(newValue?.value);
        }
      }
    },
    onFocus: () => {
      helpers?.setTouched(true);
    },
  };

  return (
    <div className="flex flex-col justify-end input_container ">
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
            {label && <span>{label} </span>}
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
      {isCreatable ? (
        <CreatableSelect
          ref={ref}
          maxMenuHeight={200}
          onCreateOption={onCreateChange}
          {...SelectProps}
        />
      ) : (
        <Select
          ref={ref}
          menuPortalTarget={document.body}
          maxMenuHeight={200}
          {...SelectProps}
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

export default forwardRef(MySelectField);
