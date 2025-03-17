import React, { useContext, useEffect, useState } from "react";
import { useFormikContext } from "formik";
import {
  AppIconType,
  IFreightCharge,
  IUserPackageOrderPayload,
} from "interfaces";
import { getIconsHandler } from "utils";
import { calculatePackageWeight, StepEnum } from "../helpers";
import { OrderContext } from "../context";
import { MyButton } from "components";
import { Alert } from "antd";

interface IProps {
  showCourierDetails?: boolean;
  calculateBill?: boolean;
  nextStepHandler?: (index?: StepEnum) => any;
}
function CourierPackageAndBillingDetails({
  showCourierDetails,
  calculateBill,
  nextStepHandler,
}: IProps) {
  const { biddingLists, getBillDetailsHandler } = useContext(OrderContext);
  const [freightCharge, setFreightCharge] = useState<Partial<IFreightCharge>>(
    {},
  );
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  const haveTripValue = values?.sourceCountry && values?.destinationCountry;
  const haveSelectedDeliveryType = values?.vendor && values?.deliveryType;
  const ConfigIcon = getIconsHandler(AppIconType.CONFIGURE);
  const WeightIcon = getIconsHandler(AppIconType.WEIGHT);
  const EditIcon = getIconsHandler(AppIconType.EDIT);

  const details = biddingLists?.find(
    (e) =>
      e?.vendor?._id == values?.vendor &&
      e?.deliveryOptions?.deliveryType?._id === values?.deliveryType,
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
    <div className={"flex flex-col border rounded-md overflow-hidden"}>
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
          <div
            className={"cursor-pointer"}
            onClick={() => nextStepHandler(StepEnum.BIDDING)}
          >
            <ConfigIcon className={"text-xl"} />
          </div>
        </div>
      )}
      {haveSelectedDeliveryType && showCourierDetails && (
        <>
          <div
            className={"flex items-center justify-between py-3 px-5 border-t"}
          >
            <div className={"flex items-center gap-2"}>
              {/*TODO: image*/}
              <div
                className={
                  "h-[30px] w-[30px] bg-gray-100 flex items-center justify-center overflow-hidden rounded-md text-black"
                }
              >
                <img
                  alt={`vendor-icon`}
                  className={`w-full h-full`}
                  src={`https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/7b/4c/8c/7b4c8cab-694f-deee-cd8d-0d26c3239626/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/460x0w.webp`}
                />
              </div>
              <div className={"flex flex-col"}>
                <span className={"font-medium"}>{details?.vendor?.name}</span>
              </div>
            </div>
            <div>
              <span className={"text-sm uppercase"}>
                {details?.deliveryOptions?.deliveryType?.name}
              </span>
              <div className={"flex items-center gap-2 text-sm"}>
                <WeightIcon />
                <span>{details?.deliveryOptions?.rateSlab?.maxKG} kg.</span>
              </div>
            </div>
          </div>
          <div className={"flex flex-col gap-2 text-sm p-2 border-t"}>
            <div
              className={"flex justify-end text-blue-500 cursor-pointer"}
              onClick={() => nextStepHandler(StepEnum.PACKAGE_DETAILS)}
            >
              <EditIcon />
            </div>
            <div className={`flex justify-between`}>
              <div>Total approx. weight</div>
              <div className={"flex items-center gap-2"}>
                <WeightIcon />
                <div>{packageWeight} kg.</div>
              </div>
            </div>
            <div className={`flex justify-between `}>
              <div>Total packages</div>
              <div className={"flex items-center gap-2"}>
                <WeightIcon />
                <div>{packageWeight} kg.</div>
              </div>
            </div>
          </div>
        </>
      )}
      {calculateBill && (
        <div
          className={`flex flex-col gap-2  p-3 border-t  text-gray-500 text-sm`}
        >
          <div className={"grid grid-cols-[1fr_50px]"}>
            <span className={""}>Base charge</span>
            <span>Rs. {freightCharge?.baseCharge}</span>
          </div>
          <div className={"grid grid-cols-[1fr_50px] pb-2"}>
            <span>Freight charge</span>
            <span>Rs. {freightCharge?.freightCharge}</span>
          </div>
          <div
            className={"grid grid-cols-[1fr_50px] border-t py-2 text-primary"}
          >
            <span>Total freight charge</span>
            <span>Rs. {freightCharge?.totalFreightCharge}</span>
          </div>
          <Alert
            message="Payment info"
            description={
              "Price depends on weight and delivery type. Weight must be verified by the vendor. Payment will be processed only after the request is accepted by the vendor."
            }
            type="info"
            showIcon
          />
          <MyButton htmlType={"submit"} name={"Confirm"} />
        </div>
      )}
    </div>
  );
}

export default CourierPackageAndBillingDetails;
