import React, { useContext, useMemo } from "react";
import { FieldArray, useFormikContext } from "formik";
import { MyFormSubmitButton, MyInput, ViewFile } from "components";
import { OptionContext } from "context";
import { getDeliveryTypeOptions, getRestrictedGroupOptions } from "utils";
import { ICountryShippingRateForm, ICourierDeliveryRateForm, ICourierRateForm } from "../interface";
import CourierRateRateTable from "./CourierRateRateTable";
import RestrictedItemsDrawerTrigger from "./RestrictedItemsDrawerTrigger";
import CourierRateRateSlabModalTrigger from "./CourierRateRateSlabModalTrigger";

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
  const canSubmitCurrentDelivery =
    !!selectedDeliveryDetail &&
    (!selectedDeliveryDetail?.isNew || !!selectedDeliveryDetail?.deliveryType) &&
    hasValue(selectedDeliveryDetail?.baseCharge) &&
    hasValue(selectedDeliveryDetail?.baseChargeCommission) &&
    hasValue(selectedDeliveryDetail?.perPackageMaxWeight) &&
    hasValidRateSlab;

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
