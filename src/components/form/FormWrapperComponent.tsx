import React from "react";

interface PropsInterface {
  title?: string;
  children?: any;
  description?: string;
  subTitle?: string;
}
const FormWrapperComponent = ({
  title,
  children,
  description,
  subTitle,
}: PropsInterface) => {
  return (
    <div className={"flex flex-col"}>
      <div className={"flex py-2 "}>
        <div className={"flex flex-col"}>
          {title && (
            <span className={"text-tBlack text-[18px] font-displayBold"}>
              {title}
            </span>
          )}{" "}
          {subTitle && (
            <span className={"text-tGray text-[16px] font-displaySemiBold "}>
              {subTitle}
            </span>
          )}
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
