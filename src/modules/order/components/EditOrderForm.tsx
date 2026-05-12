import { useEffect, useMemo } from "react";
import { useFormikContext } from "formik";
import { MyInput } from "components";
import { useApiManager } from "hooks";
import { capitalizeFirstLetter, getDeliveryTypeOptions } from "utils";
import { IOrder, IOrderCourierRateOption } from "interfaces";

const formatCourierRateSummary = (
  rate?: Pick<IOrderCourierRateOption, "deliveryType" | "carrier" | "totalCharge">
) => {
  const deliveryTypeName = rate?.deliveryType?.name || "Delivery";
  const carrierName = rate?.carrier?.name?.trim();
  const carrierLabel = carrierName ? ` (${carrierName})` : "";

  return `${deliveryTypeName}${carrierLabel} - Rs. ${rate?.totalCharge || 0}`;
};

const getCourierRateLabel = (rate: IOrderCourierRateOption) => {
  const deliveryTimeLabel =
    rate?.estimatedDeliveryTimeMin !== undefined || rate?.estimatedDeliveryTimeMax !== undefined
      ? `${rate?.estimatedDeliveryTimeMin ?? "-"}-${rate?.estimatedDeliveryTimeMax ?? "-"} days`
      : "Delivery window unavailable";

  return (
    <div className="flex min-w-[320px] max-w-full flex-col py-1 leading-tight">
      <div className="truncate text-sm font-medium text-[#111827]">
        {formatCourierRateSummary(rate)}
      </div>
      <div className="truncate pt-1 text-xs text-[#6b7280]">
        {deliveryTimeLabel}
        {rate?.perPackageMaxWeight ? ` • Up to ${rate.perPackageMaxWeight} KG/package` : ""}
      </div>
    </div>
  );
};

const applySelectedCourierRate = async (
  selectedRate: IOrderCourierRateOption | undefined,
  setFieldValue: (field: string, value: unknown) => Promise<unknown>
) => {
  await setFieldValue("rateID", selectedRate?.courierRateId || "");
  await setFieldValue("deliveryType", selectedRate?.deliveryType?._id || "");
  await setFieldValue("carrier", selectedRate?.carrier?.name || "");
};

const getDeliveryTypeId = (deliveryType?: IOrder["deliveryType"] | string) => {
  if (!deliveryType) return "";
  if (typeof deliveryType === "string") return deliveryType;
  return deliveryType?._id || "";
};

const EditOrderForm = ({
  onlyCountry,
  hideLabel,
  isFIT,
  eligibleCourierRates = [],
  isEligibleCourierRatesLoading,
  courierRateErrorMessage,
  isCourierRateSelectionReady,
  isPriceFieldsLocked,
}: {
  onlyCountry?: boolean;
  hideLabel?: boolean;
  isFIT?: boolean;
  eligibleCourierRates?: IOrderCourierRateOption[];
  isEligibleCourierRatesLoading?: boolean;
  courierRateErrorMessage?: string;
  isCourierRateSelectionReady?: boolean;
  isPriceFieldsLocked?: boolean;
}) => {
  const { values, setFieldValue } = useFormikContext<IOrder>();
  const {
    courierCountry,
    getCourierCountryHandler,
    getDeliveryTypeHandler,
    deliveryTypes,
    carriers,
    getCarriersHandler,
  } = useApiManager();
  const shouldShowDeliveryType = !onlyCountry;
  const isNonFitOrder = values?.isFIT === false;
  const isPaymentLocked = !!values?.payment?.hasPaid;
  const isRouteLocked = isPaymentLocked || !!isPriceFieldsLocked;

  const SourceCountry = useMemo(() => {
    return Object.keys(courierCountry || {});
  }, [courierCountry]);

  const DestinationCountry = useMemo(() => {
    return courierCountry?.[values?.sourceCountry] || [];
  }, [courierCountry, values?.sourceCountry]);

  const selectedEligibleRate = useMemo(
    () => eligibleCourierRates?.find((rate) => rate?.courierRateId === values?.rateID),
    [eligibleCourierRates, values?.rateID]
  );

  useEffect(() => {
    if (values?.sourceCountry) return;
    void setFieldValue("sourceCountry", SourceCountry?.[0] || "");
  }, [SourceCountry, setFieldValue, values?.sourceCountry]);

  useEffect(() => {
    if (!values?.sourceCountry) return;
    if (values?.destinationCountry) return;
    void setFieldValue("destinationCountry", DestinationCountry?.[0] || "");
  }, [DestinationCountry, setFieldValue, values?.destinationCountry, values?.sourceCountry]);

  useEffect(() => {
    void getCourierCountryHandler();
    void getCarriersHandler();
  }, [getCarriersHandler, getCourierCountryHandler]);

  useEffect(() => {
    if (isNonFitOrder) return;
    if (!shouldShowDeliveryType) return;
    if (!(values?.sourceCountry && values?.destinationCountry)) return;
    void getDeliveryTypeHandler(values.sourceCountry, values.destinationCountry, { isFIT });
  }, [
    getDeliveryTypeHandler,
    isFIT,
    isNonFitOrder,
    shouldShowDeliveryType,
    values?.destinationCountry,
    values?.sourceCountry,
  ]);

  useEffect(() => {
    if (!isNonFitOrder) return;
    if (isEligibleCourierRatesLoading) return;

    if (!eligibleCourierRates?.length) {
      if (
        isCourierRateSelectionReady &&
        (values?.rateID || values?.deliveryType || values?.carrier)
      ) {
        void applySelectedCourierRate(undefined, setFieldValue);
      }
      return;
    }

    if (selectedEligibleRate) {
      const selectedCarrierName = selectedEligibleRate?.carrier?.name || "";
      const selectedDeliveryType = selectedEligibleRate?.deliveryType?._id || "";
      if (
        values?.carrier !== selectedCarrierName ||
        getDeliveryTypeId(values?.deliveryType) !== selectedDeliveryType
      ) {
        void applySelectedCourierRate(selectedEligibleRate, setFieldValue);
      }
      return;
    }

    if (eligibleCourierRates.length === 1) {
      void applySelectedCourierRate(eligibleCourierRates[0], setFieldValue);
      return;
    }

    if (values?.rateID || values?.deliveryType || values?.carrier) {
      void applySelectedCourierRate(undefined, setFieldValue);
    }
  }, [
    eligibleCourierRates,
    isEligibleCourierRatesLoading,
    isNonFitOrder,
    selectedEligibleRate,
    setFieldValue,
    values?.carrier,
    values?.deliveryType,
    values?.rateID,
  ]);

  return (
    <div className="bg-white p-4 flex flex-col gap-4 rounded-3xl">
      <span className="text-base font-semibold">Order Details</span>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <MyInput inputSize="middle" inputType="date" label="Booked Date" name="bookedDate" />

        <MyInput
          inputSize="middle"
          inputType="text"
          placeholder="Enter tracking id"
          label="Tracking ID"
          name="trackingID"
        />

        <MyInput
          inputSize="middle"
          inputType="text"
          label="Forwarding No."
          placeholder="Enter forwarding no."
          name="forwardingNumber"
        />
        <MyInput
          inputSize={"middle"}
          inputType={"text"}
          label={"Forwarding Link"}
          placeholder={"Enter forwarding link"}
          name={"forwardingLink"}
        />

        <MyInput
          inputSize="middle"
          inputType="text"
          label="Service Provider"
          placeholder="Enter service provider"
          name="serviceProvider"
        />

        {!isNonFitOrder && (
          <MyInput
            inputSize="large"
            inputType="select"
            label="Carrier"
            name="carrier"
            placeholder="Select or type carrier"
            options={carriers?.docs?.map((c) => ({ value: c.name, label: c.name }))}
          />
        )}

        <MyInput
          allowClear={false}
          name={"sourceCountry"}
          inputType={"select"}
          inputSize={onlyCountry ? "large" : "middle"}
          label={!hideLabel && "Source country"}
          isRequired
          disabled={isRouteLocked}
          onChange={async () => {
            await setFieldValue("destinationCountry", "");
            if (isNonFitOrder) {
              await applySelectedCourierRate(undefined, setFieldValue);
            }
          }}
          placeholder={"Source country"}
          options={SourceCountry?.map((e) => ({
            value: e,
            label: capitalizeFirstLetter(e),
          }))}
        />
        <MyInput
          allowClear={false}
          inputSize={onlyCountry ? "large" : "middle"}
          name={"destinationCountry"}
          label={!hideLabel && "Destination country"}
          inputType={"select"}
          placeholder={"Destination country"}
          isRequired
          disabled={isRouteLocked}
          onChange={async () => {
            if (isNonFitOrder) {
              await applySelectedCourierRate(undefined, setFieldValue);
            }
          }}
          options={DestinationCountry?.map((e) => ({
            value: e,
            label: capitalizeFirstLetter(e),
          }))}
        />
        {isNonFitOrder ? (
          <MyInput
            inputSize={"middle"}
            label={!hideLabel && "Courier rate"}
            name={"rateID"}
            inputType={"select"}
            isRequired
            allowClear={false}
            optionLabelProp="selectedLabel"
            placeholder={
              isPaymentLocked
                ? "Payment completed; courier rate is locked"
                : isPriceFieldsLocked
                  ? "Shipment already booked; courier rate is locked"
                  : isEligibleCourierRatesLoading
                    ? "Loading courier rates"
                    : !isCourierRateSelectionReady
                      ? "Complete route and parcel details first"
                      : eligibleCourierRates?.length
                        ? "Select courier rate"
                        : "No eligible courier rates found"
            }
            disabled={
              isRouteLocked || !isCourierRateSelectionReady || isEligibleCourierRatesLoading
            }
            options={eligibleCourierRates?.map((rate) => ({
              value: rate?.courierRateId,
              label: getCourierRateLabel(rate),
              selectedLabel: formatCourierRateSummary(rate),
              title: formatCourierRateSummary(rate),
            }))}
            onChange={async (value) => {
              const selectedRate = eligibleCourierRates?.find(
                (rate) => rate?.courierRateId === value
              );
              await applySelectedCourierRate(selectedRate, setFieldValue);
            }}
          />
        ) : (
          shouldShowDeliveryType && (
            <MyInput
              inputSize={"middle"}
              label={!hideLabel && "Delivery type"}
              name={"deliveryType"}
              inputType={"select"}
              placeholder={"Delivery type"}
              options={getDeliveryTypeOptions(deliveryTypes?.docs)}
            />
          )
        )}

        <div className="pt-0 md:pt-8">
          <MyInput inputType="checkbox" label="Is DOX?" name="isDox" />
        </div>
      </div>
    </div>
  );
};
export default EditOrderForm;
