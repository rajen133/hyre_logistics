import React, { useContext, useEffect, useMemo, useState } from "react";
import { MyButton, MyInput } from "components";

import {
  capitalizeFirstLetter,
  getCountryOptions,
  getIconsHandler,
  getWeightRangeOptions,
} from "utils";
import { StepEnum } from "../helpers";
import { useFormikContext } from "formik";
import { AppIconType, IBidding, IUserPackageOrderPayload } from "interfaces";
import { OrderContext } from "../context";
import { useApiManager } from "hooks";

interface IProps {
  nextStepHandler?: (index: StepEnum) => any;
}
function BiddingTab({ nextStepHandler }: IProps) {
  const { values, setFieldValue } =
    useFormikContext<IUserPackageOrderPayload>();
  const { getBiddingHandler, isBiddingLoading, biddingLists } =
    useContext(OrderContext);
  const { getCourierCountryHandler, isCourierCountryLoading, courierCountry } =
    useApiManager();
  const [isSearched, setSearched] = useState(false);
  const onSearch = async () => {
    await getBiddingHandler(
      values?.sourceCountry,
      values?.destinationCountry,
      values?.weight,
    );
    setSearched(true);
  };

  useEffect(() => {
    (async () => {
      await getCourierCountryHandler();
    })();
  }, []);

  const onDeliveryTypeSelect = async (vendor: string, deliveryType: string) => {
    await setFieldValue("vendor", vendor);
    await setFieldValue("deliveryType", deliveryType);
    nextStepHandler(StepEnum.PACKAGE_DETAILS);
  };

  const SourceCountry = useMemo(() => {
    return Object.keys(courierCountry || {});
  }, [isCourierCountryLoading, courierCountry]);

  const DestinationCountry = useMemo(() => {
    return courierCountry?.[values?.sourceCountry] || [];
  }, [isCourierCountryLoading, courierCountry, values?.sourceCountry]);

  useEffect(() => {
    (async () => {
      if (!values?.sourceCountry) return;

      await setFieldValue("destinationCountry", DestinationCountry?.[0] || "");
    })();
  }, [SourceCountry, DestinationCountry, values?.sourceCountry]);

  return (
    <div className={"flex flex-col gap-5"}>
      <div className={"flex flex-col gap-2 border rounded-md p-5"}>
        <span className={"font-medium"}>Find Best Couriers</span>
        <div
          className={
            "grid items-center sm:grid-cols-4 grid-cols-1  sm:gap-5 gap-2 "
          }
        >
          <MyInput
            name={"sourceCountry"}
            inputType={"select"}
            isRequired
            placeholder={"From: Origin"}
            options={SourceCountry.map((e) => ({
              value: e,
              label: capitalizeFirstLetter(e),
            }))}
          />{" "}
          <MyInput
            name={"destinationCountry"}
            inputType={"select"}
            placeholder={"To: Destination"}
            isRequired
            disabled={!values?.sourceCountry}
            options={DestinationCountry.map((e) => ({
              value: e,
              label: capitalizeFirstLetter(e),
            }))}
          />
          <MyInput
            name={"weight"}
            inputType={"select"}
            placeholder={"Select approx. weight"}
            isRequired
            options={getWeightRangeOptions()}
          />
          <MyButton
            color={"blue"}
            name={"Search"}
            onClick={onSearch}
            iconType={AppIconType.SEARCH}
          />
        </div>
      </div>
      {isSearched && (
        <div className={"w-full"}>
          {isBiddingLoading ? (
            <div className={"text-center text-primary text-sm"}>Loading...</div>
          ) : !biddingLists || biddingLists?.length < 1 ? (
            <div className={"text-center text-primary text-sm "}>
              Sorry, no vendor found for this request. Please try adjusting the
              delivery type or weight.
            </div>
          ) : (
            <div className={"flex flex-col"}>
              <div
                className={
                  "flex items-center border p-5  justify-between rounded-md rounded-b-none "
                }
              >
                <div
                  className={
                    "flex sm:flex-row flex-col sm:items-center sm:gap-5 rounded-md"
                  }
                >
                  <span className={"font-medium text-lg"}>
                    Courier companies
                  </span>
                  <span className={"text-gray-500 text-sm"}>
                    {biddingLists?.length} companies found
                  </span>
                </div>
                <div>
                  <MyButton
                    variant={"outlined"}
                    name={"Sort by"}
                    size={"small"}
                  />
                </div>
              </div>
              <div
                className={
                  "grid sm:grid-cols-2 grid-cols-1 gap-5 p-5 border rounded-b-md border-t-0 h-full"
                }
              >
                {biddingLists?.map((e, key) => {
                  return (
                    <div key={key}>
                      <CourierCompanyDetails
                        onClick={() =>
                          onDeliveryTypeSelect(
                            e?.vendor?._id,
                            e?.deliveryOptions?.deliveryType?._id,
                          )
                        }
                        details={e}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const CourierCompanyDetails = ({
  details,
  onClick,
}: {
  details: Partial<IBidding>;
  onClick: any;
}) => {
  const WightIcon = getIconsHandler(AppIconType.WEIGHT);
  return (
    <div className={" rounded-md border"} onClick={onClick}>
      <div className={"flex items-center justify-between py-3 px-5"}>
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
          <div className={"flex items-center gap-1 text-sm"}>
            <WightIcon className={"text-lg"} />
            <span>{details?.deliveryOptions?.rateSlab?.maxKG} kg.</span>
          </div>
        </div>
      </div>
      <div
        className={
          "flex items-center justify-center text-sm text-gray-500 gap-x-5 gap-y-1 flex-wrap pb-3 px-5"
        }
      >
        {details?.deliveryOptions?.deliveryType?.benefits?.map((e, key) => {
          return <div key={key}>{e}</div>;
        })}{" "}
      </div>
      <div className={"flex items-center justify-between border-t p-3 px-5"}>
        <div>
          <span className={"text-sm"}>NPR.</span>{" "}
          <span className={"font-bold text-lg"}>
            {details?.deliveryOptions?.totalCharge}
          </span>
        </div>
        <div>
          <MyButton
            name={"Continue"}
            variant={"outlined"}
            color={"default"}
            size={"middle"}
          />
        </div>
      </div>
    </div>
  );
};

export default BiddingTab;
