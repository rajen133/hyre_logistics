import React, { useContext, useEffect, useState } from "react";
import { useFormikContext } from "formik";
import {
  AppIconType,
  IFreightCharge,
  IUserPackageOrderPayload,
} from "interfaces";
import { getIconsHandler } from "utils";
import { calculatePackageWeight, getBiddingDetails } from "../helpers";
import { OrderContext } from "../context";
import { MyButton } from "components";

interface IProps {
  showCourierDetails?: boolean;
  calculateBill?: boolean;
}
function CourierPackageAndBillingDetails({
  showCourierDetails,
  calculateBill,
}: IProps) {
  const { biddingLists, getBillDetailsHandler } = useContext(OrderContext);
  const [freightCharge, setFreightCharge] = useState<Partial<IFreightCharge>>(
    {},
  );
  const { values, errors } = useFormikContext<IUserPackageOrderPayload>();
  const haveTripValue = values?.sourceCountry && values?.destinationCountry;
  const haveSelectedDeliveryType = values?.vendor && values?.deliveryType;
  const ConfigIcon = getIconsHandler(AppIconType.CONFIGURE);
  const ParcelIcon = getIconsHandler(AppIconType.PARCEL);
  const { packageDetails, vendorDetails } = getBiddingDetails(
    values?.vendor,
    values?.deliveryType,
    biddingLists,
  );
  const packageWeight = calculatePackageWeight(values);

  useEffect(() => {
    if (!calculateBill) return;
    (async () => {
      const data = await getBillDetailsHandler({
        vendor: values?.vendor,
        deliveryType: values?.deliveryType,
        sourceCountry: values?.sourceCountry,
        destinationCountry: values?.destinationCountry,
        weight: packageWeight,
      });
      setFreightCharge(data);
    })();
  }, [calculateBill]);

  return (
    <div className={"flex flex-col bg-white rounded-md overflow-hidden"}>
      {haveTripValue && (
        <div className={"flex items-center justify-between gap-5 p-3"}>
          <div className={"flex flex-col gap-1"}>
            <span className={"text-sm text-gray-500"}>Your trip</span>
            <div className={"flex items-center gap-2 text-primary text-[1rem]"}>
              <span>{values?.sourceCountry}</span>
              <span>-</span>
              <span>{values?.destinationCountry}</span>
            </div>
          </div>
          <div className={"cursor-pointer"}>
            <ConfigIcon className={"text-xl"} />
          </div>
        </div>
      )}
      {haveSelectedDeliveryType && showCourierDetails && (
        <>
          <div
            className={`flex  p-3 border-t items-center justify-between bg-white text-primary`}
          >
            <div className={"flex items-center gap-2"}>
              {/*TODO: image*/}
              <div
                className={
                  "h-[40px] w-[40px] bg-gray-100 flex items-center justify-center text-xl rounded-md text-black"
                }
              >
                <ParcelIcon />
              </div>
              <div className={"flex flex-col gap-1 "}>
                <span className={"text-green-500 text-[0.8rem]"}>
                  {packageDetails?.deliveryType?.name}
                </span>
                <span className={" text-[1rem] font-medium"}>
                  {vendorDetails?.vendor?.name}
                </span>
              </div>
            </div>
          </div>{" "}
          <div
            className={`flex  p-3 border-t items-center justify-between bg-white text-primary text-sm`}
          >
            <div>Total package weight</div>
            <div className={"w-[100px]"}>{packageWeight} kg.</div>
          </div>
        </>
      )}
      {calculateBill && (
        <div
          className={`flex flex-col gap-2  p-3 border-t  bg-white text-gray-500 text-sm`}
        >
          <div className={"grid grid-cols-[1fr_100px]"}>
            <span className={""}>Base charge</span>
            <span>Rs. {freightCharge?.baseCharge}</span>
          </div>
          <div className={"grid grid-cols-[1fr_100px] pb-2"}>
            <span>Freight charge</span>
            <span>Rs. {freightCharge?.freightCharge}</span>
          </div>
          <div
            className={"grid grid-cols-[1fr_100px] border-t py-2 text-primary"}
          >
            <span>Total freight charge</span>
            <span>Rs. {freightCharge?.totalFreightCharge}</span>
          </div>
          <MyButton htmlType={"submit"} name={"Confirm"} />
        </div>
      )}
    </div>
  );
}

export default CourierPackageAndBillingDetails;
