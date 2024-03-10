import React from "react";

import { BoxModal } from "components";
import { capitalizeAfterSpace } from "utils";
import { NotificationInterface } from "interfaces";
interface PropsInterface {
  details: NotificationInterface;
  closeHandler(): any;
}
function MyNotificationDetailsModal({ details, closeHandler }: PropsInterface) {
  return (
    <BoxModal
      title={capitalizeAfterSpace(details?.title)}
      closeHandler={closeHandler}
    >
      <div className={"flex flex-col gap-2"}>
        <div
          className={
            "flex items-center text-gray-500 gap-2 divide-gray-200 divide-x-2 text-[12px]"
          }
        >
          <span>{details?.date}</span>
        </div>
        <p className={"text-justify w-[500px] text-[16px] text-black"}>
          {details?.description}
        </p>
      </div>
    </BoxModal>
  );
}

export default MyNotificationDetailsModal;
