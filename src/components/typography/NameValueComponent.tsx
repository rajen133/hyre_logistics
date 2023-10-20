import React from "react";
import { NameValueTextInterface } from "./interfaces";
import Skeleton from "react-loading-skeleton";
import { capitalizeAfterSpace } from "../../utils";

function NameValueText({
  name,
  nameStyle,
  valueStyle,
  value,
  containerStyle,
  isLoading,
  alignDirection,
  onValueClickHandler,
  abbreviation,
}: NameValueTextInterface) {
  const isClickable = typeof onValueClickHandler === "function";
  return (
    <div
      className={`flex  gap-1 text-[14px] ${
        alignDirection === "row" ? " items-center" : "flex-col"
      } ${containerStyle} `}
    >
      <span className={`font-semibold text-black text-[15px] ${nameStyle}`}>
        <span> {capitalizeAfterSpace(name)} </span>
        {abbreviation && (
          <span
            className={"text-[11px] text-gray-500"}
          >{`(${abbreviation})`}</span>
        )}
      </span>
      {isLoading ? (
        <div data-testid={"name-value-loading"}>
          <Skeleton width={100} />
        </div>
      ) : (
        <span
          onClick={isClickable ? onValueClickHandler : undefined}
          className={`text-gray-900 ${
            isClickable && "cursor-pointer "
          } ${valueStyle}`}
        >
          {value}
        </span>
      )}
    </div>
  );
}

export default NameValueText;
