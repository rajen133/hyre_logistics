import React, { useEffect, useMemo, useRef, useState } from "react";
import { useField, useFormikContext } from "formik";

import { MyInput } from "components";
import { CountryType, IUserPackageOrderPayload } from "interfaces";

import { getSampleAddressPlaceholder } from "../../helpers";
import { usePhoneSuggestions } from "./PickupDetailsForm";

export function ConsigneeForm({
  country,
  shouldPrefetchPhoneSuggestions,
}: {
  country?: CountryType;
  shouldPrefetchPhoneSuggestions?: boolean;
}) {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  const [secondaryPhoneField, , secondaryPhoneHelpers] = useField<string | undefined>(
    "consignee.secondaryPhone"
  );
  const [streetField, , streetHelpers] = useField<string | undefined>("consignee.address.street");
  const [cityField, , cityHelpers] = useField<string | undefined>("consignee.address.city");
  const [countyField, , countyHelpers] = useField<string | undefined>("consignee.address.county");
  const [postalCodeField, , postalCodeHelpers] = useField<string | undefined>(
    "consignee.address.postalCode"
  );
  const [isSecondaryPhoneExpanded, setIsSecondaryPhoneExpanded] = useState(false);
  const [isAddressExpanded, setIsAddressExpanded] = useState(false);
  const [isAddressClosing, setIsAddressClosing] = useState(false);
  const hasPrefetchedPhoneSuggestionsRef = useRef(false);
  const { preload: preloadPhoneSuggestions } = usePhoneSuggestions({
    enabled: shouldPrefetchPhoneSuggestions,
  });

  const hasSecondaryPhone = Boolean(secondaryPhoneField.value);
  const hasDetailedAddress =
    Boolean(cityField.value) || Boolean(countyField.value) || Boolean(postalCodeField.value);
  const hasStartedFillingReceiverDetails = Boolean(
    values?.consignee?.name ||
      values?.consignee?.phone ||
      values?.consignee?.email ||
      values?.consignee?.secondaryPhone ||
      values?.consignee?.address?.street ||
      values?.consignee?.address?.city ||
      values?.consignee?.address?.county ||
      values?.consignee?.address?.postalCode
  );

  const showSecondaryPhone = hasSecondaryPhone || isSecondaryPhoneExpanded;
  const showFullAddress = hasDetailedAddress || isAddressExpanded;
  const showCollapsedAddress = !showFullAddress && !isAddressClosing;
  const addressPlaceholder = useMemo(() => getSampleAddressPlaceholder(country), [country]);

  useEffect(() => {
    if (
      !shouldPrefetchPhoneSuggestions ||
      !hasStartedFillingReceiverDetails ||
      hasPrefetchedPhoneSuggestionsRef.current
    ) {
      return;
    }

    hasPrefetchedPhoneSuggestionsRef.current = true;
    void preloadPhoneSuggestions();
  }, [hasStartedFillingReceiverDetails, preloadPhoneSuggestions, shouldPrefetchPhoneSuggestions]);

  const removeSecondaryPhone = () => {
    void secondaryPhoneHelpers.setValue(undefined);
    setIsSecondaryPhoneExpanded(false);
  };

  const removeAddress = () => {
    setIsAddressClosing(true);
    window.setTimeout(() => {
      const mergedAddress = [
        streetField.value,
        cityField.value,
        countyField.value,
        postalCodeField.value,
      ]
        .map((value) => String(value || "").trim())
        .filter(Boolean)
        .join(", ");

      void streetHelpers.setValue(mergedAddress || undefined);
      void cityHelpers.setValue(undefined);
      void countyHelpers.setValue(undefined);
      void postalCodeHelpers.setValue(undefined);
      setIsAddressExpanded(false);
      setIsAddressClosing(false);
    }, 180);
  };

  return (
    <div className={"flex flex-col gap-2"}>
      <MyInput name={`consignee.name`} isRequired placeholder={"eg: John Doe"} label={"Name"} />
      <div
        className={`grid items-start gap-2 ${
          showSecondaryPhone ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
        }`}
      >
        <MyInput
          name={`consignee.phone`}
          isRequired
          phoneCountry={country}
          inputType={"phone"}
          placeholder={"Enter phone"}
          label={"Phone"}
        />
        {showSecondaryPhone && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-sm">Secondary phone</span>
              <button
                type="button"
                onClick={removeSecondaryPhone}
                className="text-[11px] font-medium text-ash-500 transition hover:text-primary"
              >
                Remove
              </button>
            </div>
            <MyInput
              inputType={"phone"}
              phoneCountry={country}
              name={`consignee.secondaryPhone`}
              placeholder={"Enter secondary phone"}
            />
          </div>
        )}
      </div>
      <MyInput name={`consignee.email`} placeholder={"Enter email"} label={"Email"} />

      {!showSecondaryPhone && (
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => setIsSecondaryPhoneExpanded(true)}
            className="rounded-full border border-ash-200 bg-white px-3 py-1.5 text-[11px] font-medium text-ash-600 transition hover:border-ash-300 hover:bg-ash-50"
          >
            Add secondary phone
          </button>
        </div>
      )}

      {showCollapsedAddress && (
        <div className="flex flex-col gap-2">
          <MyInput
            name={`consignee.address.street`}
            placeholder={addressPlaceholder}
            label={"Address"}
            isRequired
          />
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => setIsAddressExpanded(true)}
              className="rounded-full border border-ash-200 bg-white px-3 py-1.5 text-[11px] font-medium text-ash-600 transition hover:border-ash-300 hover:bg-ash-50"
            >
              Add full address
            </button>
          </div>
        </div>
      )}

      {(showFullAddress || isAddressClosing) && (
        <div
          className={`overflow-hidden transition-all duration-200 ease-out ${
            isAddressClosing
              ? "max-h-[420px] translate-y-0 opacity-0"
              : "max-h-[420px] translate-y-0 opacity-100"
          }`}
        >
          <div className="flex flex-col gap-2 rounded-xl border border-ash-100 bg-white p-3 shadow-[0_1px_1px_rgba(15,23,42,0.03)]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={"font-medium"}>Full address</span>
              </div>
              <button
                type="button"
                onClick={removeAddress}
                className="text-[11px] font-medium text-ash-400 transition hover:text-primary"
              >
                Remove
              </button>
            </div>
            <div className={"grid grid-cols-2 gap-2 items-start"}>
              <div className="col-span-2">
                <MyInput
                  name={`consignee.address.street`}
                  placeholder={addressPlaceholder}
                  label={"Street Address"}
                  isRequired
                />
              </div>
              <div className="col-span-2">
                <MyInput
                  name={`consignee.address.city`}
                  placeholder={"Enter city"}
                  label={"City"}
                />
              </div>
              <MyInput
                name={`consignee.address.county`}
                placeholder={"Enter state"}
                label={"State"}
              />
              <MyInput
                name={`consignee.address.postalCode`}
                placeholder={"Enter postal code"}
                label={"Postal code"}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
