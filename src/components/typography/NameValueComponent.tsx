import React from "react";
import { NameValueTextInterface } from "./interfaces";
import Skeleton from "react-loading-skeleton";

function NameValueText({
  name,
  nameStyle,
  valueStyle,
  value,
  containerStyle,
  isLoading,
  alignDirection,
  onValueClickHandler,
}: NameValueTextInterface) {
  return (
    <div
      className={`flex  gap-1 text-[16px] ${
        alignDirection === "row" ? " items-center" : "flex-col"
      } ${containerStyle} `}
    >
      <span className={`font-semibold text-black ${nameStyle}`}>{name}</span>
      {isLoading ? (
        <div data-testid={"name-value-loading"}>
          <Skeleton width={100} />
        </div>
      ) : (
        <span
          onClick={
            typeof onValueClickHandler === "function"
              ? onValueClickHandler
              : undefined
          }
          className={`text-gray-900 text-[16px] cursor-pointer ${valueStyle}`}
        >
          {value}
        </span>
      )}
    </div>
  );
}

export default NameValueText;
