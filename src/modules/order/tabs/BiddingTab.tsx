// Refactored BiddingTab.tsx with better card height, clean bottom sheet, badge/featured styling
import React, { useContext, useEffect, useMemo, useState } from "react";
import { MyButton, MyInput, UserProfileCard } from "components";
import {
  capitalizeFirstLetter,
  getIconsHandler,
  getWeightRangeOptions,
} from "utils";
import { StepEnum } from "../helpers";
import { useFormikContext } from "formik";
import {
  AppIconType,
  IBidding,
  IUserPackageOrderPayload,
} from "interfaces";
import { OrderContext } from "../context";
import { useApiManager } from "hooks";
import { Badge } from "antd";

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
  const [isSearched, setSearched] = useState(biddingLists?.length > 0);
  const [selectedBid, setSelectedBid] = useState<IBidding | null>(null);

  const isMobile = useMemo(() => window.innerWidth < 768, []);

  const onSearch = async () => {
    setSearched(true);
    await getBiddingHandler(
      values?.sourceCountry,
      values?.destinationCountry,
      values?.weight,
    );
  };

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
      await getCourierCountryHandler();
    })();
  }, []);

  useEffect(() => {
    if (!values?.sourceCountry) return;
    if (values?.destinationCountry) return;
    setFieldValue("destinationCountry", DestinationCountry?.[0] || "");
  }, [SourceCountry, DestinationCountry, values?.sourceCountry]);

  useEffect(() => {
    if (values?.sourceCountry) return;
    setFieldValue("sourceCountry", SourceCountry?.[0] || "");
  }, [SourceCountry]);

  return (
    <div className="flex justify-center">
      <div className="w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <div className={"flex flex-col gap-5 pb-20"}>
      <div className={"flex flex-col gap-2 border rounded-md p-5"}>
        <span className={"font-medium"}>Find Best Couriers</span>
        <div className={"grid items-center sm:grid-cols-4 grid-cols-1 sm:gap-5 gap-2"}>
          <MyInput
            name="sourceCountry"
            inputType="select"
            isRequired
            placeholder="From: Origin"
            options={SourceCountry.map((e) => ({
              value: e,
              label: capitalizeFirstLetter(e),
            }))}
          />
          <MyInput
            name="destinationCountry"
            inputType="select"
            placeholder="To: Destination"
            isRequired
            disabled={!values?.sourceCountry}
            options={DestinationCountry.map((e) => ({
              value: e,
              label: capitalizeFirstLetter(e),
            }))}
          />
          <MyInput
            name="weight"
            inputType="select"
            placeholder="Select approx. weight"
            isRequired
            options={getWeightRangeOptions()}
          />
          <MyButton
            name="Search"
            onClick={onSearch}
            iconType={AppIconType.SEARCH}
          />
        </div>
      </div>

      {isSearched && (
        <div className="w-full">
          {isBiddingLoading ? (
            <div className="text-center text-primary text-sm">Loading...</div>
          ) : !biddingLists || biddingLists.length < 1 ? (
            <div className="text-center text-primary text-sm">
              Sorry, no vendor found for this request. Try adjusting filters.
            </div>
          ) : (
            <div className="flex flex-col">
              <div className="flex items-center border p-5 justify-between rounded-md rounded-b-none">
                <div className="flex sm:flex-row flex-col sm:items-center sm:gap-5">
                  <span className="font-medium text-lg">Courier companies</span>
                  <span className="text-gray-500 text-sm">
                    {biddingLists.length} companies found
                  </span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 grid-cols-1 gap-5 p-5 border rounded-b-md border-t-0">
                {biddingLists.map((e, key) => (
                  <div key={key} className="h-full">
                    <CourierCompanyDetails
                      details={e}
                      onClick={() => {
                        if (isMobile) setSelectedBid(e as IBidding);
                        else
                          onDeliveryTypeSelect(
                            e.vendor._id,
                            e.deliveryOptions.deliveryType._id,
                          );
                      }}
                      isMobile={isMobile}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {selectedBid && isMobile && (
        <div className="fixed bottom-0 left-0 right-0 bg-white shadow-2xl border-t px-4 py-3 z-50 flex justify-between items-center">
          <div>
            <div className="text-sm font-medium text-gray-800">
              {selectedBid.vendor?.legalName || selectedBid.vendor?.name}
            </div>
            <div className="text-xs text-gray-500">
              {selectedBid.vendor?.address?.street}, {selectedBid.vendor?.address?.city}
            </div>
            <div className="text-xl font-bold text-black mt-1">
              NPR {selectedBid.deliveryOptions?.totalCharge?.toFixed(2)}
            </div>
          </div>
          <MyButton
            name="Continue"
            color="default"
            onClick={() => {
              onDeliveryTypeSelect(
                selectedBid.vendor._id,
                selectedBid.deliveryOptions?.deliveryType?._id,
              );
              setSelectedBid(null);
            }}
          />
        </div>
      )}
    </div>
      </div>
    </div>
  );
}

function CourierCompanyDetails({
                                 details,
                                 onClick,
                                 isMobile,
                               }: {
  details: Partial<IBidding>;
  onClick: () => void;
  isMobile: boolean;
}) {
  const DotIcon = getIconsHandler(AppIconType.DOT);
  const badgeName = details?.vendor?.badge?.[0]?.name;

  return (
    <Badge.Ribbon
      placement="start"
      style={{ display: details?.vendor?.isFeatured ? "block" : "none" }}
      text="★ Featured"
      color="#FFD700"
    >
      <div
        onClick={onClick}
        className="h-full flex flex-col justify-between transition-shadow hover:shadow-xl hover:border-blue-500 duration-300 rounded-2xl border bg-white cursor-pointer p-5"
      >
        <div className="flex items-start justify-between gap-2">
          <UserProfileCard
            allowMultiLine={false}
            textClassName="text-base font-semibold"
            rating={details?.currentAverageRating || 5}
            profile={details?.vendor?.logo}
            name={{ first: details?.vendor?.name }}
          />
          <span className="text-[11px] font-semibold text-pink-700 bg-pink-100 px-2 py-0.5 rounded-full w-fit">
            {badgeName}
          </span>
        </div>

        <div className="text-xs text-gray-500 mt-1">
          {details?.vendor?.address?.street}, {details?.vendor?.address?.city}
        </div>

        <div className="flex flex-col gap-1 text-sm text-gray-700 mt-2">
          {details?.deliveryOptions?.deliveryType?.benefits?.map((b, idx) => (
            <div className="flex items-center gap-1" key={idx}>
              <DotIcon className="text-xs" />
              <span>{b}</span>
            </div>
          ))}
        </div>

        <div className="border-t mt-4 pt-3 flex justify-between items-center">
          <div>
            <div className="text-xs text-gray-500">Starting from</div>
            <div className="text-lg font-bold text-black">
              NPR. {details?.deliveryOptions?.totalCharge?.toFixed(2)}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full font-medium">
              {details?.deliveryOptions?.deliveryType?.name}
            </span>
            {/*{!isMobile && (*/}
            {/*  <MyButton*/}
            {/*    name="Continue"*/}
            {/*    variant="outlined"*/}
            {/*    color="default"*/}
            {/*    size="small"*/}
            {/*  />*/}
            {/*)}*/}
          </div>
        </div>
      </div>
    </Badge.Ribbon>
  );
}

export default BiddingTab;