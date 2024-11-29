import React from "react";
import { NameValueTextInterface } from "./interfaces";
import Skeleton from "react-loading-skeleton";
import { capitalizeAfterSpace } from "utils";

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
  isLink,
}: NameValueTextInterface) {
  const isClickable = typeof onValueClickHandler === "function";
  return (
    <div
      className={`flex  gap-1  text-[15px] ${
        alignDirection === "row" ? " items-center" : "flex-col"
      } ${containerStyle} `}
    >
      <span className={`text-black ${nameStyle} font-displaySemiBold `}>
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
      ) : isLink ? (
        <a
          href={String(value)}
          className={"text-blue-600 underline"}
          target={"_blank"}
        >
          {value}
        </a>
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
