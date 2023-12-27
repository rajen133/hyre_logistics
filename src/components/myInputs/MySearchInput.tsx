import React from "react";

import { useSearchParams } from "react-router-dom";
import { QueryStringEnum } from "interfaces";
import { capitalizeAfterSpace } from "utils";

import { MySearchInputInterface } from "./inputs.interface";
import "./styles.css";

export default function MySearchField({
  onChangeCallbackHandler,
  isNiceToHave,
  abbreviation,
  label,
  isRequired,
  placeholder,
  inputSize,
}: MySearchInputInterface) {
  const [query, setQuery] = useSearchParams();
  const value = query.get(QueryStringEnum.SEARCH);
  const onChangeHandler = (e) => {
    let value = e?.target?.value;
    query.set(QueryStringEnum.SEARCH, value);
    setQuery(query);
    if (typeof onChangeCallbackHandler === "function") {
      onChangeCallbackHandler(value);
    }
  };
  return (
    <div className={`input_container`}>
      {(label || abbreviation || isNiceToHave) && (
        <label
          className={`input_label  ${
            inputSize === "sm"
              ? "text-[12px]"
              : inputSize === "md"
              ? "text-[14px]"
              : "text-[16px]"
          }`}
        >
          <div>
            {label && <span>{capitalizeAfterSpace(label)} </span>}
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
      <input
        value={value}
        onChange={onChangeHandler}
        placeholder={placeholder || "Search"}
        type={"search"}
        className={` input_style rounded-md border-gray-200 border-2 ${
          inputSize === "sm"
            ? "text-[12px]  h-[30px]"
            : inputSize === "md"
            ? "text-[14px]  min-h-[35px]"
            : "text-[16px] min-h-[40px]"
        }`}
      />
    </div>
  );
}
