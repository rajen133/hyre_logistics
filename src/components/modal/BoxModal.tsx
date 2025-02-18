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
}: BoxModalInterface) {
  const CloseIcon = getIconHelper(IconTypeEnum.CLOSE);
  const haveCloseHandler = (() => {
    return typeof closeHandler === "function";
  })();
  return (
    <div
      onClick={() => typeof closeHandler == "function" && closeHandler()}
      className="fixed flex items-start  justify-center h-screen w-screen left-0 top-0 z-[9999] bg-gray-700 bg-opacity-70"
    >
      {isFullSize ? (
        <div
          onClick={(e) => e?.stopPropagation()}
          className={"h-full overflow-y-scroll hideScroll w-full"}
        >
          {children}
        </div>
      ) : (
        <div
          style={{ width: width }}
          onClick={(e) => e?.stopPropagation()}
          className={`bg-white ${
            width || "min-w-[40vw] max-w-[50vw]"
          }  rounded-md p-5 mt-20`}
        >
          <div className="flex justify-between items-center border-b-2 pb-2">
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
          <div className=" pt-5 pb-2 max-h-[60vh] overflow-y-scroll ">
            {children}
          </div>
        </div>
      )}
    </div>
  );
}
