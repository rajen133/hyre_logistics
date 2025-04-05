import React, { useContext, useEffect, useMemo, useState } from "react";
import { useFormikContext } from "formik";
import {
  AppIconType,
  IFreightCharge,
  IUserPackageOrderPayload,
} from "interfaces";
import { commaSeparator, getIconsHandler } from "utils";
import { calculatePackageWeight, StepEnum } from "../helpers";
import { OrderContext } from "../context";
import { MyButton, UserProfileCard } from "components";
import { Alert } from "antd";

interface IProps {
  showCourierDetails?: boolean;
  showPackageDetails?: boolean;
  calculateBill?: boolean;
  nextStepHandler?: (index?: StepEnum) => any;
}
function CourierPackageAndBillingDetails({
  showCourierDetails,
  calculateBill,
  nextStepHandler,
  showPackageDetails,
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

  const details = useMemo(() => {
    return biddingLists?.find(
      (e) =>
        e?.vendor?._id == values?.vendor &&
        e?.deliveryOptions?.deliveryType?._id === values?.deliveryType,
    );
  }, [values?.vendor, biddingLists]);
  const packageWeight = calculatePackageWeight(values?.itemsCustomer);

  useEffect(() => {
    if (!calculateBill) return;
    (async () => {
      const data = await getBillDetailsHandler({
        vendor: values?.vendor,
        deliveryType: values?.deliveryType,
        sourceCountry: values?.sourceCountry,
        destinationCountry: values?.destinationCountry,
        weight: Math.max(
          packageWeight?.totalVolWeight,
          packageWeight?.totalWeight,
        ),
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
              <UserProfileCard
                textClassName={"text-lg"}
                rating={5} // TODO: update it
                profile={details?.vendor?.logo}
                name={{ first: details?.vendor?.name }}
              />
            </div>
            <div className={"flex items-center gap-2"}>
              <span className={"text-sm uppercase text-black font-medium"}>
                {details?.deliveryOptions?.deliveryType?.name}
              </span>
            </div>
          </div>
        </>
      )}
      {showPackageDetails && (
        <div className={"flex flex-col gap-2 text-sm p-2 border-t"}>
          <div
            className={"flex justify-end text-blue-500 cursor-pointer"}
            onClick={() => nextStepHandler(StepEnum.PACKAGE_DETAILS)}
          >
            <EditIcon />
          </div>
          {/*<div className={`flex justify-between`}>*/}
          {/*  <div>Approx. volumetric weight</div>*/}
          {/*  <div className={"flex items-center gap-2"}>*/}
          {/*    <WeightIcon />*/}
          {/*    <div>{packageWeight?.totalVolWeight} kg.</div>*/}
          {/*  </div>*/}
          {/*</div>*/}
          <div className={`flex justify-between`}>
            <div>Approx. Weight</div>
            <div className={"flex items-center gap-2"}>
              <WeightIcon />
              <div>{packageWeight?.totalWeight} K.G.</div>
            </div>
          </div>
          {/*<div className={`flex justify-between`}>*/}
          {/*  <div>Approx. chargeable weight</div>*/}
          {/*  <div className={"flex items-center gap-2"}>*/}
          {/*    <WeightIcon />*/}
          {/*    <div>*/}
          {/*      {Math.max(*/}
          {/*        packageWeight?.totalWeight,*/}
          {/*        packageWeight?.totalVolWeight,*/}
          {/*      )}{" "}*/}
          {/*      kg.*/}
          {/*    </div>*/}
          {/*  </div>*/}
          {/*</div>*/}
          <div className={`flex justify-between `}>
            <div>Total Packages</div>
            <div className={"flex items-center gap-2"}>
              <div>{values?.itemsCustomer?.length}</div>
            </div>
          </div>
        </div>
      )}
      {calculateBill && (
        <div
          className={`flex flex-col gap-2  p-3 border-t  text-gray-500 text-sm`}
        >
          <div className={"grid grid-cols-[1fr_100px] pb-2"}>
            <span>Freight Charge</span>
            <span>Rs. {commaSeparator(freightCharge?.freightCharge)}</span>
          </div>
          <div className={"grid grid-cols-[1fr_100px]"}>
            <span className={""}>Handling Charge</span>
            <span>Rs. {commaSeparator(freightCharge?.baseCharge)}</span>
          </div>
          <div
            className={"grid grid-cols-[1fr_100px] border-t py-2 text-primary"}
          >
            <span>Total Shipping Charge</span>
            <span>Rs. {commaSeparator(freightCharge?.orderAmount)}</span>
          </div>
          <Alert
            description={
              "Price depends on weight and delivery type. Weight must be verified by the vendor. Payment will be processed only after the request is accepted by the vendor."
            }
            type="warning"
            showIcon
          />
          <MyButton htmlType={"submit"} name={"Confirm"} />
          <MyButton
            name={"Back"}
            variant={"text"}
            onClick={() => nextStepHandler(StepEnum.PACKAGE_DETAILS)}
          />
        </div>
      )}
    </div>
  );
}

export default CourierPackageAndBillingDetails;
