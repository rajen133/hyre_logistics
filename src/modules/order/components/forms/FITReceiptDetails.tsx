import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { Drawer, Spin } from "antd";
import { useFormikContext } from "formik";

import {
  IUserPackageOrderPayload,
  IFreightCharge,
  AppIconType,
  IOrderCourierRateOption,
} from "interfaces";
import { OrderContext } from "context";
import { useAuthorization } from "hooks";
import { getIconsHandler } from "utils";
import { MyButton } from "components";

import { calculatePackageWeight } from "../../helpers";
import { BillingAmountDetails } from "../BillingDetailsComponent";

export const FITReceiptDetails = ({
  isEdit,
  eligibleCourierRates = [],
  isEligibleCourierRatesLoading,
  courierRateErrorMessage,
  isCourierRateSelectionReady,
  isMobileView,
  triggerOnly,
}: {
  isEdit?: boolean;
  eligibleCourierRates?: IOrderCourierRateOption[];
  isEligibleCourierRatesLoading?: boolean;
  courierRateErrorMessage?: string;
  isCourierRateSelectionReady?: boolean;
  isMobileView?: boolean;
  triggerOnly?: boolean;
}) => {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  const [freightCharge, setFreightCharge] = useState<Partial<IFreightCharge>>({});
  const DownIcon = getIconsHandler(AppIconType.DOWN);
  const [showReceipt, setReceipt] = useState(false);
  const [isReceiptLoading, setReceiptLoading] = useState(false);
  const { currentVendorId } = useAuthorization();
  const orderContext = useContext(OrderContext);
  const latestReceiptRequestRef = useRef(0);
  const formVendor = values?.vendor as string | { _id?: string } | undefined;
  const resolvedVendorId =
    currentVendorId || (typeof formVendor === "string" ? formVendor : formVendor?._id) || undefined;

  const totalWeight = useMemo(
    () => calculatePackageWeight(values?.itemsVendor),
    [values?.itemsVendor]
  );
  const chargeAmountSignature = useMemo(
    () => (values?.charges || []).map((charge) => Number(charge?.amount) || 0).join("|"),
    [values?.charges]
  );

  const showReceiptForEdit = isEdit ? !isMobileView || showReceipt : showReceipt;
  const shouldGateReceipt = values?.isFIT === false;
  const isReceiptBlocked =
    shouldGateReceipt &&
    (!isCourierRateSelectionReady ||
      isEligibleCourierRatesLoading ||
      !values?.rateID ||
      !eligibleCourierRates?.length);

  useEffect(() => {
    if (!showReceiptForEdit) return;
    if (isReceiptBlocked) {
      latestReceiptRequestRef.current += 1;
      setReceiptLoading(false);
      setFreightCharge({
        baseCharge: 0,
        freightCharge: 0,
        orderAmount: 0,
      });
      return;
    }
    if (!values?.deliveryType && !values?.rateID) {
      latestReceiptRequestRef.current += 1;
      setReceiptLoading(false);
      setFreightCharge({
        baseCharge: 0,
        freightCharge: 0,
        orderAmount: 0,
      });
      return;
    }

    const requestId = latestReceiptRequestRef.current + 1;
    latestReceiptRequestRef.current = requestId;
    setReceiptLoading(true);

    void (async () => {
      try {
        const data = await orderContext.getBillDetailsHandler({
          vendor: resolvedVendorId,
          ...(values?.rateID
            ? {
                rateID: values.rateID,
              }
            : {
                deliveryType: values?.deliveryType,
                sourceCountry: values?.sourceCountry,
                destinationCountry: values?.destinationCountry,
              }),
          weight: totalWeight?.chargeableWeight,
          totalPackages: values?.itemsVendor?.length,
        });
        if (latestReceiptRequestRef.current !== requestId) return;

        const additionalChargeTotal = (values?.charges || []).reduce(
          (sum, charge) => sum + (Number(charge?.amount) || 0),
          0
        );
        setFreightCharge({
          ...data,
          orderAmount: (data?.baseCharge || 0) + (data?.freightCharge || 0) + additionalChargeTotal,
        });
      } finally {
        if (latestReceiptRequestRef.current === requestId) {
          setReceiptLoading(false);
        }
      }
    })();
  }, [
    orderContext,
    resolvedVendorId,
    showReceiptForEdit,
    chargeAmountSignature,
    values?.rateID,
    totalWeight?.chargeableWeight,
    values?.deliveryType,
    values?.destinationCountry,
    values?.itemsVendor?.length,
    values?.isFIT,
    eligibleCourierRates?.length,
    isCourierRateSelectionReady,
    isEligibleCourierRatesLoading,
    isReceiptBlocked,
    values?.sourceCountry,
    values?.vendor,
  ]);

  const receiptContent = (
    <div className={`relative overflow-hidden bg-white rounded-3xl p-4 flex flex-col gap-4`}>
      <div className={"font-semibold text-base"}>Receipt</div>
      <div className={isReceiptBlocked ? "pointer-events-none blur-[2px] opacity-50" : ""}>
        <BillingAmountDetails
          charge={freightCharge}
          additionalCharge={values?.charges}
          isLoading={isReceiptLoading}
        />
      </div>
      {isReceiptBlocked && (
        <div className="absolute inset-0 flex items-center justify-center rounded-3xl bg-[linear-gradient(180deg,rgba(255,255,255,0.78),rgba(248,250,252,0.94))] p-4 backdrop-blur-sm">
          {isEligibleCourierRatesLoading ? (
            <div className="flex w-full max-w-[360px] min-w-0 flex-col items-center gap-3 rounded-2xl border border-white/80 bg-white/85 px-5 py-5 text-sm text-[#4b5563] shadow-[0_18px_45px_rgba(15,23,42,0.08)]">
              <Spin size="small" />
              <span className="text-center">
                Checking live courier rates for this route and chargeable weight.
              </span>
            </div>
          ) : (
            <div className="flex w-full max-w-[360px] min-w-0 flex-col gap-2 rounded-2xl border border-white/80 bg-white/88 px-5 py-5 shadow-[0_18px_45px_rgba(15,23,42,0.08)]">
              <span className="text-sm font-semibold text-[#111827]">Pricing unavailable</span>
              <span className="break-words text-sm leading-6 text-[#6b7280]">
                {courierRateErrorMessage ||
                  "Choose a matching courier rate to preview the updated pricing."}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );

  return (
    <>
      {!isEdit && (
        <div
          className={"flex items-center gap-2 cursor-pointer text-black text-sm select-none"}
          onClick={() => setReceipt((current) => !current)}
        >
          <DownIcon />
          <span>View receipt</span>
        </div>
      )}
      {isEdit && isMobileView ? (
        <>
          <MyButton
            name={showReceipt ? "Hide Receipt" : "View Receipt"}
            variant="outlined"
            className="w-full rounded-2xl py-3"
            size="small"
            onClick={() => setReceipt((current) => !current)}
          />
          {!triggerOnly && (
            <Drawer
              placement="bottom"
              height="78vh"
              open={showReceipt}
              onClose={() => setReceipt(false)}
              title="Receipt"
              className="[&_.ant-drawer-content]:rounded-t-[28px] [&_.ant-drawer-header]:border-b-0 [&_.ant-drawer-body]:bg-[#f7f7f5] [&_.ant-drawer-body]:p-4"
            >
              {receiptContent}
            </Drawer>
          )}
        </>
      ) : (
        showReceiptForEdit && receiptContent
      )}
    </>
  );
};
