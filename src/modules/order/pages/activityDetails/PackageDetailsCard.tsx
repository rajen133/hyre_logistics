import React from "react";
import { Popover } from "antd";
import { getIconsHandler } from "utils";
import { AppIconType, IOrder } from "interfaces";

type PackageDetailsCardProps = {
  details: IOrder;
  id: string;
};

const PackageDetailsCard = ({ details }: PackageDetailsCardProps) => {
  const ParcelIcon = getIconsHandler(AppIconType.PARCEL);
  const InfoIcon = getIconsHandler(AppIconType.INFO);

  return (
    <div className={"flex flex-col gap-2  bg-white w-full rounded-3xl p-4 "}>
      <span className={"text-base font-semibold text-black"}>Verified Parcels</span>
      <div className={"flex flex-col gap-2"}>
        {details?.itemsVendor?.map((e) => {
          return (
            <div key={e?._id} className={"flex items-start gap-2"}>
              <div className={"bg-ash-50 rounded-full p-1 text-red-500"}>
                <ParcelIcon />
              </div>
              <div>
                <div className={"flex items-center gap-2"}>
                  <span>{e?.description}</span>
                  <div className="text-xs text-gray-500">Weight: {e?.chargeableWeight} K.G.</div>
                  <Popover
                    content={
                      <div className={"text-xs flex flex-col gap-2"}>
                        <div className={"flex items-center justify-between"}>
                          <span>Package Weight</span>
                          <span>{e?.weight} K.G.</span>
                        </div>
                        <div className={"flex items-center justify-between"}>
                          <span>Volumetric Weight</span>
                          <span>{e?.volumetricWeight} K.G.</span>
                        </div>
                        <div className={"flex items-center justify-between"}>
                          <span>Chargeable Weight</span>
                          <span>{e?.chargeableWeight} K.G.</span>
                        </div>
                      </div>
                    }
                    title="Weight"
                  >
                    <InfoIcon className={"text-blue-500 text-sm cursor-pointer"} />
                  </Popover>
                </div>
                <span className={"text-xs text-gray-500"}>
                  {e?.commodity
                    ?.map((item) => (typeof item === "string" ? item : item?.name))
                    ?.join(", ")}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PackageDetailsCard;
