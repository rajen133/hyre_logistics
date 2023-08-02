import React from "react";
import { FormWrapperPropsInterface } from "./interfaces";
const FormWrapperComponent: React.FC<FormWrapperPropsInterface> = ({
  title,
  children,
  description,
}) => {
  return (
    <div className={"flex flex-col"}>
      <div className={"flex py-2 "}>
        <div className={"flex flex-col"}>
          <span className={"text-tBlack text-[18px] font-displaySemiBold"}>
            {title}
          </span>
          {description && (
            <p className={"text-gray-500 text-[14px] text-justify"}>
              {description}
            </p>
          )}
        </div>
      </div>
      <div className={"py-2"}>{children}</div>
    </div>
  );
};

export default FormWrapperComponent;
