import React from "react";

import { getIconHelper } from "utils";
import { IconTypeEnum } from "interfaces";

import { BoxModalInterface } from "./interfaces";

export default function ModalComponent({
  title,
  closeHandler,
  children,
  titleFontSize,
  width,
  closeSize,
  CloseContent,
  isFullSize,
  position = "center",
}: BoxModalInterface) {
  const CloseIcon = getIconHelper(IconTypeEnum.CLOSE);
  const haveCloseHandler = (() => {
    return typeof closeHandler === "function";
  })();
  const Render = (() => {
    if (isFullSize) {
      return (
        <div
          onClick={(e) => e?.stopPropagation()}
          className={"h-full overflow-y-scroll hideScroll w-full"}
        >
          {children}
        </div>
      );
    } else if (position === "center") {
      return (
        <div
          style={{ width: width }}
          onClick={(e) => e?.stopPropagation()}
          className={`bg-white ${
            width || "min-w-[40vw] max-w-[50vw]"
          }  rounded-md overflow-hidden mt-20`}
        >
          <div className="flex justify-between items-center border-b-2 p-5 pb-2">
            <span
              className={`font-displaySemiBold ${
                titleFontSize || "text-[18px]"
              } text-primary`}
            >
              {title}
            </span>
            {haveCloseHandler &&
              (CloseContent || (
                <CloseIcon
                  style={{
                    fontSize: closeSize,
                  }}
                  data-testid={"box-modal-close-button"}
                  className={`${
                    !closeSize && "text-[40px]"
                  } text-gray-400 cursor-pointer`}
                  onClick={() => closeHandler()}
                />
              ))}
          </div>
          <div className=" pt-5 pb-5 px-5 max-h-[80vh] overflow-y-scroll ">
            {children}
          </div>
        </div>
      );
    } else if (position === "right") {
      return (
        <div
          style={{ width: width }}
          onClick={(e) => e?.stopPropagation()}
          className={`bg-white ${
            width || "min-w-[600px] max-w-[600px]"
          } p-5 h-full overflow-scroll hideScroll`}
        >
          <div className="flex justify-between items-center border-b pb-2">
            <span
              className={`font-displaySemiBold ${
                titleFontSize || "text-[18px]"
              } text-primary`}
            >
              {title}
            </span>
            {haveCloseHandler &&
              (CloseContent || (
                <CloseIcon
                  style={{
                    fontSize: closeSize,
                  }}
                  data-testid={"box-modal-close-button"}
                  className={`${
                    !closeSize && "text-[40px]"
                  } text-gray-300 cursor-pointer`}
                  onClick={() => closeHandler()}
                />
              ))}
          </div>
          <div className=" pt-5 pb-2 h-[90%] overflow-y-scroll ">
            {children}
          </div>
        </div>
      );
    }
  })();
  return (
    <div
      onClick={() => typeof closeHandler == "function" && closeHandler()}
      className={`fixed flex items-start ${
        position === "center"
          ? "justify-center"
          : position === "right"
            ? "justify-end"
            : ""
      }  h-screen hideScroll w-screen left-0 top-0 z-[9999] bg-gray-700 bg-opacity-70`}
    >
      {Render}
    </div>
  );
}
