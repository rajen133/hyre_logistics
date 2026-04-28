import React, { useContext, useMemo } from "react";
import { FieldArray, useFormikContext } from "formik";
import moment from "moment";
import { MyFormSubmitButton, MyInput, ViewFile } from "components";
import { OptionContext } from "context";
import { DEFAULT_TIMEZONE } from "constant";
import { getDeliveryTypeOptions, getRestrictedGroupOptions } from "utils";
import { ICountryShippingRateForm, ICourierDeliveryRateForm, ICourierRateForm } from "../interface";
import CourierRateRateTable from "./CourierRateRateTable";
import RestrictedItemsDrawerTrigger from "./RestrictedItemsDrawerTrigger";
import CourierRateRateSlabModalTrigger from "./CourierRateRateSlabModalTrigger";
import { getSupportedTimezones } from "./courierRateFormUtils";
import { hasRateSlabBlockingErrors } from "./courierRateRateSlabUtils";

type CourierRateInputFormProps = {
  countryIndex: string;
  deliveryTypeIndex: string;
  viewOnly?: boolean;
};

const CourierRateInputForm = ({
  countryIndex,
  deliveryTypeIndex,
  viewOnly,
}: CourierRateInputFormProps) => {
  const { values, dirty } = useFormikContext<ICourierRateForm>();
  const {
    options: { deliveryTypes, carriers, restrictedGroups },
    optionObject: { restrictedGroupObject },
  } = useContext(OptionContext);
  const selectedCountryDetail = useMemo(() => {
    return values?.country?.[countryIndex] as ICountryShippingRateForm;
  }, [values?.country, countryIndex]);

  const selectedDeliveryDetail = useMemo(() => {
    return selectedCountryDetail?.delivery?.[deliveryTypeIndex] as ICourierDeliveryRateForm;
  }, [selectedCountryDetail, deliveryTypeIndex]);
  const { setFieldValue } = useFormikContext<ICourierRateForm>();

  const selectableDeliveryType = () => {
    const deliveryTypeOptions = getDeliveryTypeOptions(deliveryTypes);
    return deliveryTypeOptions?.filter((option) => {
      const countryDetails = values?.country?.[countryIndex] as ICountryShippingRateForm;
      const currentDeliveryType = selectedDeliveryDetail.deliveryType;
      const currentCarrierId = selectedDeliveryDetail.carrierId;

      if (currentDeliveryType == option?.value) return true;
      if (!currentCarrierId) return true;

      return !countryDetails?.delivery?.some((value) => {
        return value?.deliveryType === option?.value && value?.carrierId === currentCarrierId;
      });
    });
  };
  const formIndexName = `country.${countryIndex}.delivery.${deliveryTypeIndex}`;
  const carrierOptions = useMemo(() => {
    return carriers?.map((carrier) => {
      const name = carrier?.name || "Unknown";
      const initial = name?.[0]?.toUpperCase() || "?";
      return {
        label: (
          <div className="flex items-center gap-2">
            {carrier?.logo ? (
              <ViewFile
                className={"max-w-[24px] max-h-[24px] rounded-lg"}
                name={[carrier?.logo]}
                canPreview={false}
              />
            ) : (
              <span className="h-6 w-6 rounded-full bg-gray-100 text-xs text-gray-600 flex items-center justify-center">
                {initial}
              </span>
            )}
            <span>{name}</span>
          </div>
        ),
        value: carrier?._id,
        title: name,
      };
    });
  }, [carriers]);
  const restrictedGroupOptions = useMemo(
    () => getRestrictedGroupOptions(restrictedGroups),
    [restrictedGroups]
  );
  const timezoneOptions = useMemo(
    () => getSupportedTimezones().map((timezone) => ({ label: timezone, value: timezone })),
    []
  );
  const restrictedGroupIds = Array.isArray(selectedDeliveryDetail?.restrictedGroupIds)
    ? selectedDeliveryDetail.restrictedGroupIds.filter(Boolean)
    : [];
  const hasValue = (value: unknown) => value !== "" && value !== null && value !== undefined;
  const hasValidRateSlab = (selectedDeliveryDetail?.rateSlab || []).every(
    (rate) =>
      hasValue(rate?.minKG) &&
      hasValue(rate?.maxKG) &&
      hasValue(rate?.charge) &&
      hasValue(rate?.commission) &&
      !!rate?.rateType
  );
  const hasBlockingRateSlabErrors = hasRateSlabBlockingErrors(selectedDeliveryDetail?.rateSlab);
  const canSubmitCurrentDelivery =
    !!selectedDeliveryDetail &&
    (!selectedDeliveryDetail?.isNew || !!selectedDeliveryDetail?.deliveryType) &&
    hasValue(selectedDeliveryDetail?.baseCharge) &&
    hasValue(selectedDeliveryDetail?.baseChargeCommission) &&
    hasValue(selectedDeliveryDetail?.perPackageMaxWeight) &&
    hasValidRateSlab &&
    !hasBlockingRateSlabErrors;
  const validityExtensionSuggestions: Array<{
    key: string;
    label: string;
    amount: number;
    unit: moment.unitOfTime.DurationConstructor;
  }> = [
    { key: "plus-1-day", label: "+1 Day", amount: 1, unit: "day" },
    { key: "plus-3-days", label: "+3 Days", amount: 3, unit: "days" },
    { key: "plus-7-days", label: "+7 Days", amount: 7, unit: "days" },
    { key: "plus-1-month", label: "+1 Month", amount: 1, unit: "month" },
    { key: "plus-3-months", label: "+3 Months", amount: 3, unit: "months" },
  ];
  const applyValiditySuggestion = async (
    amount: number,
    unit: moment.unitOfTime.DurationConstructor
  ) => {
    const currentValidity = selectedDeliveryDetail?.validUntil;
    const nextValue = (
      currentValidity && moment(currentValidity).isValid()
        ? moment.max(moment(), moment(currentValidity))
        : moment()
    )
      .add(amount, unit)
      .seconds(0)
      .milliseconds(0)
      .format("YYYY-MM-DDTHH:mm");

    await setFieldValue(`${formIndexName}.validUntil`, nextValue);
    if (!selectedDeliveryDetail?.validUntilTimezone) {
      await setFieldValue(`${formIndexName}.validUntilTimezone`, DEFAULT_TIMEZONE);
    }
  };

  return (
    <div className="flex flex-col gap-8 h-full overflow-scroll">
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {selectedDeliveryDetail?.isNew && (
          <MyInput
            inputType="select"
            options={selectableDeliveryType()}
            name={`${formIndexName}.deliveryType`}
            isRequired
            label="Delivery type"
            placeholder="Select delivery type"
          />
        )}
        <MyInput
          inputType="select"
          options={carrierOptions}
          name={`${formIndexName}.carrierId`}
          disabled={viewOnly}
          label="Carrier"
          placeholder="Select carrier"
        />
        <MyInput
          inputType="number"
          disabled={viewOnly}
          name={`${formIndexName}.baseCharge`}
          label="Handling Charge"
          isRequired
          placeholder="eg: 200"
        />
        <MyInput
          inputType="number"
          disabled={viewOnly}
          name={`${formIndexName}.baseChargeCommission`}
          label="Base commission charge"
          isRequired
          placeholder="eg: 200"
        />

        <div className="flex flex-col gap-1">
          <label htmlFor="" className="text-sm font-sans mb-1">
            Etd. Delivery Time (Bussiness days)
          </label>
          <div className="grid grid-cols-2 gap-4 ">
            <MyInput
              inputType="number"
              disabled={viewOnly}
              name={`${formIndexName}.estimatedDeliveryTimeMin`}
              placeholder="Min"
              integerOnly
            />
            <MyInput
              inputType="number"
              disabled={viewOnly}
              name={`${formIndexName}.estimatedDeliveryTimeMax`}
              placeholder="Max"
              integerOnly
            />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-sm">Restricted Groups</span>
            <RestrictedItemsDrawerTrigger
              groupIds={restrictedGroupIds}
              groupObject={restrictedGroupObject}
              disabled={viewOnly}
            />
          </div>
          <MyInput
            inputType="select"
            name={`${formIndexName}.restrictedGroupIds`}
            multiple
            disabled={viewOnly}
            options={restrictedGroupOptions}
            placeholder="Select restricted groups"
          />
        </div>
        <MyInput
          inputType="number"
          disabled={viewOnly}
          name={`${formIndexName}.perPackageMaxWeight`}
          label="Max. weight per package (KG)"
          isRequired
          placeholder="eg: 20 KG"
        />
        <div className="flex flex-col gap-2">
          <MyInput
            inputType="date"
            disabled={viewOnly}
            name={`${formIndexName}.validUntil`}
            label="Valid Until"
            minDate={moment().startOf("day").toISOString()}
            showTime={{ format: "HH:mm" }}
            placeholder="Select validity date"
          />
          {!viewOnly && (
            <div className="flex flex-wrap gap-2">
              {validityExtensionSuggestions.map((suggestion) => (
                <button
                  key={suggestion.key}
                  type="button"
                  className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-600 transition hover:border-gray-300 hover:bg-gray-100 hover:text-gray-900"
                  onClick={() => {
                    void applyValiditySuggestion(suggestion.amount, suggestion.unit);
                  }}
                >
                  {suggestion.label}
                </button>
              ))}
            </div>
          )}
        </div>
        <MyInput
          inputType="select"
          disabled={viewOnly}
          name={`${formIndexName}.validUntilTimezone`}
          label="Validity Timezone"
          placeholder="Select timezone"
          options={timezoneOptions}
        />
      </div>

      <div className="flex flex-col gap-4 h-full overflow-scroll hide-scrollbar">
        <div className="flex items-center justify-between gap-3 pr-2">
          <span className="text-[1rem] font-bold">Rate Slab</span>
          <CourierRateRateSlabModalTrigger
            parentFieldName={formIndexName}
            rateSlab={selectedDeliveryDetail?.rateSlab || []}
            allowEdit={!viewOnly}
            title="Rate Slab"
          />
        </div>
        <FieldArray name={`${formIndexName}.rateSlab`}>
          {({ insert, remove }) => {
            return (
              <CourierRateRateTable
                parentFieldName={formIndexName}
                rateSlab={selectedDeliveryDetail?.rateSlab}
                insert={insert}
                remove={remove}
              />
            );
          }}
        </FieldArray>
      </div>

      {!viewOnly && (
        <div className="sticky bottom-0 z-10 bg-white">
          <MyFormSubmitButton disabled={!dirty || !canSubmitCurrentDelivery} />
        </div>
      )}
    </div>
  );
};

export default CourierRateInputForm;
