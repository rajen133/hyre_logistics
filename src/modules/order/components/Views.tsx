import { AppIconType, IOrder } from "interfaces";
import {
  capitalizeFirstLetter,
  getIconsHandler,
  getPackageStatusColor,
} from "utils";
import { ViewFile } from "components";
import React from "react";

export const VendorAndTripDetails = ({ details }: { details: IOrder }) => {
  const TransferIcon = getIconsHandler(AppIconType.TRANSFER);

  return (
    <div className={"bg-white text-sm rounded-md"}>
      <div className={"flex items-center justify-between border-b p-2"}>
        <div className={"flex items-center gap-2"}>
          <span className={""}>#{details?.wayBillNumber}</span>
        </div>
        <div
          style={{
            backgroundColor: getPackageStatusColor(details?.status),
          }}
          className={`text-white p-1 px-2  text-[0.8rem] rounded-sm`}
        >
          {capitalizeFirstLetter(details?.status)}
        </div>
      </div>
      {/*src-dest country*/}
      <div className={"flex items-center justify-between p-2"}>
        <div className={"flex flex-col"}>
          <span className={"font-bold"}>{details?.sourceCountry}</span>
        </div>{" "}
        <div>
          <TransferIcon className={"text-[1.5rem]"} />
        </div>
        <div className={"flex flex-col"}>
          <span className={"font-bold"}>{details?.destinationCountry}</span>
        </div>
      </div>

      {/*vendor details*/}
      <div className={"flex items-center gap-2 p-2 border-t"}>
        <ViewFile
          className={"max-h-[35px] max-w-[35px] rounded-md"}
          name={[details?.vendor?.logo]}
        />
        <div className={"flex flex-col"}>
          <span className={"text-green-500 text-[0.8rem]"}>
            {details?.deliveryType?.name}
          </span>
          <span className={" font-medium"}>{details?.vendor?.name}</span>
        </div>
      </div>
    </div>
  );
};
