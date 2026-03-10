import React, { useMemo, useState } from "react";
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
  const DownIcon = getIconsHandler(AppIconType.DOWN);
  const [isExpanded, setExpanded] = useState(false);
  const summary = useMemo(() => {
    const totalPackages = details?.itemsVendor?.length || 0;
    const totalChargeableWeight = (details?.itemsVendor || []).reduce(
      (sum, item) => sum + (Number(item?.chargeableWeight) || 0),
      0
    );
    return { totalPackages, totalChargeableWeight };
  }, [details?.itemsVendor]);

  return (
    <div className={"w-full rounded-3xl border border-ash-200 bg-white p-5"}>
      <button
        type={"button"}
        onClick={() => setExpanded((prev) => !prev)}
        className={"flex w-full flex-wrap items-center justify-between gap-2 text-left"}
      >
        <span className={"text-base font-semibold text-primary sm:text-lg"}>Verified Parcels</span>
        <span className={"flex items-center gap-3 text-xs text-ash-500 sm:text-sm"}>
          <span>
            {summary.totalPackages} package{summary.totalPackages > 1 ? "s" : ""}
          </span>
          <span>{summary.totalChargeableWeight} K.G.</span>
          <DownIcon
            className={`text-base text-primary transition-transform ${
              isExpanded ? "rotate-180" : ""
            }`}
          />
        </span>
      </button>
      {isExpanded && (
        <div className={"mt-3 flex animate-slide-up flex-col gap-3"}>
          {details?.itemsVendor?.map((e) => {
            return (
              <div
                key={e?._id}
                className={"flex items-start gap-3 rounded-2xl border border-ash-100 p-3"}
              >
                <div className={"rounded-full bg-ash-50 p-2 text-primary"}>
                  <ParcelIcon />
                </div>
                <div className={"min-w-0 flex-1"}>
                  <div className={"flex min-w-0 flex-wrap items-center gap-2"}>
                    <span className={"break-words text-sm font-semibold text-primary sm:text-base"}>
                      {e?.description}
                    </span>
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
                      <InfoIcon className={"cursor-pointer text-sm text-primary"} />
                    </Popover>
                  </div>
                  <span className={"break-words text-xs text-gray-500"}>
                    {e?.commodity?.map((item) => item?.name)?.join(", ")}
                  </span>
                </div>
                <span className={"text-xs text-gray-500"}>
                  {e?.commodity
                    ?.map((item) => (typeof item === "string" ? item : item?.name))
                    ?.join(", ")}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default PackageDetailsCard;
