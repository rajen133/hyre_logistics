import React, { useContext, useEffect, useMemo, useState } from "react";
import { useFormikContext } from "formik";

import { IUserPackageOrderPayload, IFreightCharge, AppIconType } from "interfaces";
import { OrderContext } from "context";
import { useAuthorization } from "hooks";
import { getIconsHandler } from "utils";

import { calculatePackageWeight } from "../../helpers";
import { BillingAmountDetails } from "../BillingDetailsComponent";

export const FITReceiptDetails = ({ isEdit }: { isEdit?: boolean }) => {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  const [freightCharge, setFreightCharge] = useState<Partial<IFreightCharge>>({});
  const DownIcon = getIconsHandler(AppIconType.DOWN);
  const [showReceipt, setReceipt] = useState(false);
  const { currentVendorId } = useAuthorization();
  const orderContext = useContext(OrderContext);

  const totalWeight = useMemo(
    () => calculatePackageWeight(values?.itemsVendor),
    [values?.itemsVendor]
  );

  const showReceiptForEdit = isEdit ? true : showReceipt;

  useEffect(() => {
    if (!showReceiptForEdit) return;
    if (!values?.deliveryType) {
      setFreightCharge({
        baseCharge: 0,
        freightCharge: 0,
        orderAmount: 0,
      });
      return;
    }

    void (async () => {
      const data = await orderContext.getBillDetailsHandler({
        vendor: currentVendorId || values?.vendor,
        deliveryType: values?.deliveryType,
        sourceCountry: values?.sourceCountry,
        destinationCountry: values?.destinationCountry,
        weight: totalWeight?.chargeableWeight,
        totalPackages: values?.itemsVendor?.length,
      });
      setFreightCharge(data);
    })();
  }, [
    currentVendorId,
    orderContext,
    showReceiptForEdit,
    totalWeight?.chargeableWeight,
    values?.deliveryType,
    values?.destinationCountry,
    values?.itemsVendor?.length,
    values?.sourceCountry,
    values?.vendor,
  ]);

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
      {showReceiptForEdit && (
        <div className={`bg-white rounded-3xl p-4 flex flex-col gap-4`}>
          <div className={"font-semibold text-base"}>Receipt</div>
          <BillingAmountDetails charge={freightCharge} additionalCharge={values?.charges} />
        </div>
      )}
    </>
  );
};
