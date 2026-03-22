import React, { useEffect, useState } from "react";
import moment from "moment";
import { IoTimeOutline } from "react-icons/io5";
import { MdOutlineInventory2, MdOutlineLocalShipping } from "react-icons/md";
import { useQueryParams } from "hooks";
import { ViewFile } from "components";
import "./ActiveShipmentMobileCard.css";
import { IHomeActiveShipment } from "../helpers";
import {
  getActiveShipmentChipLabel,
  getActiveShipmentProgress,
  getActiveShipmentTone,
  isAcceptedActiveShipment,
  isPendingActiveShipment,
  isReviewingActiveShipment,
} from "../helpers";

function ActiveShipmentMobileCard({ shipment }: { shipment: IHomeActiveShipment }) {
  const { goToActivityDetails } = useQueryParams();
  const tone = getActiveShipmentTone(shipment.status);
  const progress = getActiveShipmentProgress(shipment.statusOrder);
  const activityDate = shipment.latestUpdate?.actionAt || shipment.updatedAt || shipment.createdAt;
  const activityLabel = shipment.latestUpdate?.actionAt ? "Updated" : "Created";
  const DefaultIcon = isPendingActiveShipment(shipment.status)
    ? MdOutlineInventory2
    : MdOutlineLocalShipping;
  const vendorVisual = shipment.vendor?.logo || shipment.vendor?.displayPicture;
  const [hasVisualError, setHasVisualError] = useState(false);
  const canRenderVendorImage = !!vendorVisual && !hasVisualError;
  const isPendingShipment = isPendingActiveShipment(shipment.status);
  const isReviewingShipment = isReviewingActiveShipment(shipment.status);
  const isAcceptedShipment = isAcceptedActiveShipment(shipment.status);
  const showProgress = !isPendingShipment && progress > 0;
  const shouldAnimateProgress = showProgress && !isPendingShipment;

  useEffect(() => {
    setHasVisualError(false);
  }, [vendorVisual]);

  return (
    <button
      type="button"
      onClick={() => shipment.activityId && goToActivityDetails(shipment.activityId)}
      className="relative w-full overflow-hidden rounded-xl border border-slate-100 bg-white p-5 text-left shadow-sm transition-all active:scale-[0.99]"
    >
      <div
        className="absolute left-0 top-0 bottom-0 w-[4px] rounded-r-full"
        style={{ backgroundColor: tone.accentColor }}
      />
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
            {canRenderVendorImage ? (
              <ViewFile
                name={[vendorVisual]}
                canPreview={false}
                onError={() => setHasVisualError(true)}
                className="!h-10 !w-10 !min-h-10 !min-w-10 !max-h-10 !max-w-10 rounded-lg object-cover"
              />
            ) : (
              <DefaultIcon className="text-[22px]" />
            )}
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-bold text-primary">
              {shipment.vendor?.name || shipment.wayBillNumber}
            </div>
            <div className="text-[10px] text-ash-500 flex items-center gap-1">
              <IoTimeOutline className="text-[12px]" />
              <span>
                {activityLabel} {moment(activityDate).fromNow()}
              </span>
            </div>
          </div>
        </div>
        <div
          className="shrink-0 rounded-full border px-2 py-1 text-[10px] font-bold uppercase tracking-tight"
          style={tone.pillStyle}
        >
          <div className="flex items-center gap-1.5">
            {isReviewingShipment && (
              <span className="shipment-review-pulse flex items-center gap-1">
                <span className="shipment-review-pulse__dot" />
              </span>
            )}
            {isAcceptedShipment && (
              <span className="shipment-accepted-check" aria-hidden="true">
                <span className="shipment-accepted-check__mark" />
              </span>
            )}
            <span>{getActiveShipmentChipLabel(shipment.status)}</span>
          </div>
        </div>
      </div>

      <div className={`flex items-center gap-4 ${showProgress ? "mt-3 py-2" : "mt-2 py-1"}`}>
        <div className="flex flex-col items-center">
          <div
            className="h-2.5 w-2.5 rounded-full border-2"
            style={{
              borderColor: tone.activeDotColor,
              backgroundColor: tone.activeDotColor,
            }}
          />
          <div
            className={`h-8 ${isPendingShipment ? "w-0 border-l-2 border-dashed" : "w-0.5"}`}
            style={{ borderColor: tone.lineColor, backgroundColor: tone.lineColor }}
          />
          <div
            className="h-2.5 w-2.5 rounded-full border-2 bg-white"
            style={{ borderColor: tone.inactiveDotColor }}
          />
        </div>
        <div className="flex h-14 flex-1 flex-col justify-between">
          <div className="flex items-start justify-between gap-3">
            <span className="text-xs font-semibold text-primary line-clamp-1">
              {shipment.source}
            </span>
            <span className="shrink-0 text-[10px] text-ash-500">Pickup</span>
          </div>
          <div className="flex items-end justify-between gap-3">
            <span className="text-xs font-semibold text-ash-400 line-clamp-1">
              {shipment.destination}
            </span>
            <span className="shrink-0 text-[10px] text-ash-500">Destination</span>
          </div>
        </div>
      </div>

      {showProgress && (
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100">
          <div
            className="shipment-progress-fill relative h-full rounded-full"
            style={{ width: `${progress}%`, backgroundColor: tone.progressColor }}
          >
            {shouldAnimateProgress && (
              <span className="shipment-progress-shimmer pointer-events-none absolute inset-0" />
            )}
          </div>
        </div>
      )}
    </button>
  );
}

export default ActiveShipmentMobileCard;
