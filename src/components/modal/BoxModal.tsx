import React from "react";

import { getIconHelper } from "utils";
import { IconTypeEnum } from "interfaces";

import { BoxModalInterface } from "./interfaces";

export default function ModalComponent({
  title,
  closeHandler,
  children,
}: BoxModalInterface) {
  const CloseIcon = getIconHelper(IconTypeEnum.CLOSE);
  const haveCloseHandler = (() => {
    return typeof closeHandler === "function";
  })();
  return (
    <div className="fixed flex items-start pt-20 justify-center h-screen w-screen left-0 top-0 z-[9999] bg-gray-700 bg-opacity-70">
      <div className={`bg-white min-w-[40vw] rounded-md p-5 `}>
        <div className="flex justify-between items-center border-b-2 pb-2">
          <span className={"font-bold text-[18px] text-primary"}>{title}</span>
          {haveCloseHandler && (
            <CloseIcon
              data-testid={"box-modal-close-button"}
              className={"text-[40px] text-gray-300 cursor-pointer"}
              onClick={() => closeHandler()}
            />
          )}
        </div>
        <div className="p-2 py-5  min-h-[20vh] max-h-[60vh] overflow-y-scroll ">
          {children}
        </div>
      </div>
    </div>
  );
}
