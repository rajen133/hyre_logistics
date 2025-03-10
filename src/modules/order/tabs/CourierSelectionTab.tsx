import React, { useContext, useEffect } from "react";
import { MyButton, MyInput } from "components";
import { useFormikContext } from "formik";
import { AppIconType, IUserPackageOrderPayload } from "interfaces";
import { CourierPackageAndBillingDetails } from "../components";
import { OrderContext } from "../context";
import { getIconsHandler } from "utils";
import { getBiddingDetails, StepEnum } from "../helpers";
import { Alert } from "antd";

interface IProps {
  nextStepHandler?: (index: StepEnum) => any;
}
function CourierSelectionTab({ nextStepHandler }: IProps) {
  const { values, setFieldValue } =
    useFormikContext<IUserPackageOrderPayload>();

  const { getBiddingHandler, isBiddingLoading, biddingLists } =
    useContext(OrderContext);

  useEffect(() => {
    (async () => {
      await getBiddingHandler(
        values?.sourceCountry,
        values?.destinationCountry,
        values?.weight,
      );
    })();
  }, [values?.sourceCountry, values?.destinationCountry, values?.weight]);
  const onSubmit = async () => {
    nextStepHandler(StepEnum.PACKAGE_DETAILS);
  };
  const ParcelIcon = getIconsHandler(AppIconType.PARCEL);
  const CheckIcon = getIconsHandler(AppIconType.CHECK);
  const { packageDetails } = getBiddingDetails(
    values?.vendor,
    values?.deliveryType,
    biddingLists,
  );
  return (
    <div className={"flex flex-col gap-5"}>
      <CourierPackageAndBillingDetails
        nextStepHandler={nextStepHandler}
        showApproxWeight
      />
      <Alert
        message="Price depends on weight and delivery type."
        type="info"
        showIcon
      />
      <>
        {isBiddingLoading ? (
          <span className={"text-center text-primary text-sm"}>Loading...</span>
        ) : biddingLists?.length < 1 ? (
          <span className={"text-center text-primary text-sm "}>
            Sorry, no vendor found for this request. Please try adjusting the
            delivery type or weight.
          </span>
        ) : (
          <div className={"flex flex-col gap-2"}>
            <span className={"text-gray-500"}>Courier company</span>
            <div className={"rounded-md overflow-hidden"}>
              {biddingLists?.map((e, key) => {
                const isLast = key === biddingLists?.length - 1;
                const isSelected = e?.vendor?._id === values?.vendor;
                return (
                  <div
                    key={key}
                    className={` cursor-pointer ${!isLast ? "border-b" : ""} `}
                  >
                    <div
                      className={`flex  p-4  items-center justify-between ${isSelected ? "bg-black text-white" : "bg-white text-primary"}`}
                      onClick={async () => {
                        await setFieldValue("vendor", e?.vendor?._id);
                        await setFieldValue(
                          "deliveryType",
                          e?.deliveryOptions?.[0]?.deliveryType?._id || "",
                        );
                      }}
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
                        <span className={"text-[1rem] font-medium"}>
                          {e?.vendor?.name}
                        </span>
                      </div>
                      <div className={"flex flex-col"}>
                        <span className={"text-sm"}>Rs. {e?.minCharge}</span>
                        <span className={"text-sm text-gray-400"}>
                          Min. charge
                        </span>
                      </div>
                    </div>
                    {isSelected && (
                      <div className={"flex flex-col gap-2 p-2"}>
                        <div className={"flex flex-col gap-1"}>
                          {e?.deliveryOptions?.map((deliveryType, dKey) => {
                            return (
                              <div className={`bg-white `} key={dKey}>
                                <div
                                  className={
                                    "flex items-center justify-between p-4 border-b"
                                  }
                                >
                                  <div className={"flex items-center"}>
                                    <MyInput
                                      name={"deliveryType"}
                                      inputType={"radio"}
                                      radioOptions={[
                                        {
                                          value:
                                            deliveryType?.deliveryType?._id,
                                          label:
                                            deliveryType?.deliveryType?.name,
                                        },
                                      ]}
                                    />
                                  </div>
                                  <span className={" text-sm"}>
                                    Rs. {deliveryType?.totalCharge}
                                  </span>
                                </div>
                                <div
                                  className={
                                    "flex flex-col gap-1 p-2 text-sm text-gray-500"
                                  }
                                >
                                  {deliveryType?.deliveryType?.benefits?.map(
                                    (benefit, bKey) => {
                                      return (
                                        <div
                                          key={bKey}
                                          className={"flex items-center gap-1"}
                                        >
                                          <CheckIcon
                                            className={"text-[0.6rem]"}
                                          />
                                          ️ <span>{benefit}</span>
                                        </div>
                                      );
                                    },
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        <div
                          className={
                            "flex flex-col gap-1 text-sm bg-white  p-2"
                          }
                        >
                          <div className={"grid grid-cols-[1fr_50px]"}>
                            <span>Base charge</span>
                            <span>Rs. {packageDetails?.baseCharge}</span>
                          </div>
                          <div className={"grid grid-cols-[1fr_50px] pb-2"}>
                            <span>Freight charge</span>
                            <span>Rs. {packageDetails?.freightCharge}</span>
                          </div>
                          <div
                            className={
                              "grid grid-cols-[1fr_50px] border-t py-2"
                            }
                          >
                            <span>Total charge</span>
                            <span>Rs. {packageDetails?.totalCharge}</span>
                          </div>
                          <MyButton name={"Confirm"} onClick={onSubmit} />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </>
    </div>
  );
}

export default CourierSelectionTab;
