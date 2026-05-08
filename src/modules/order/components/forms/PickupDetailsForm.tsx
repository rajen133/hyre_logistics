import React, { useEffect, useMemo, useState } from "react";
import { useField, useFormikContext } from "formik";
import moment from "moment";
import { MyInput } from "components";
import { CountryType, IUserPackageOrderPayload } from "interfaces";
import { ApiUrl } from "constant";
import { Api } from "services";
import { CountryPhoneCodes } from "utils";
import { getAvailableDeliveryDescriptionSuggestions } from "../../helpers";

const softChipClassName =
  "shrink-0 rounded-full border border-[#E5E7EB] bg-[linear-gradient(180deg,#FFFFFF_0%,#F8FAFC_100%)] px-3 py-1 text-[11px] font-semibold tracking-[0.01em] text-[#1F2937] shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition duration-200 hover:-translate-y-[1px] hover:border-[#D1D5DB] hover:shadow-[0_8px_20px_rgba(15,23,42,0.08)] active:translate-y-0";
const accentChipClassName =
  "shrink-0 rounded-full border border-[#BFDBFE] bg-[linear-gradient(180deg,#FFFFFF_0%,#EFF6FF_100%)] px-3.5 py-2 text-[11px] font-semibold tracking-[0.01em] text-[#1D4ED8] shadow-[0_1px_2px_rgba(37,99,235,0.08)] transition duration-200 hover:-translate-y-[1px] hover:border-[#93C5FD] hover:bg-[linear-gradient(180deg,#FFFFFF_0%,#DBEAFE_100%)] hover:shadow-[0_10px_24px_rgba(37,99,235,0.14)] active:translate-y-0";

let cachedPhoneSuggestions: string[] | null = null;
let phoneSuggestionsRequest: Promise<string[]> | null = null;

const normalizePhoneSuggestionsResponse = (data: unknown) =>
  Array.isArray(data)
    ? data.filter((value: unknown): value is string => typeof value === "string")
    : [];

const getPhoneDigits = (value: string) => value.replace(/\D/g, "");

const allCountryDialCodeDigits = Array.from(
  new Set(Object.values(CountryPhoneCodes).map(getPhoneDigits).filter(Boolean))
).sort((left, right) => right.length - left.length);

export const normalizeSuggestedPhoneForCountry = (
  value: string | undefined,
  countryCode: string
) => {
  const normalized = String(value || "")
    .trim()
    .replace(/\s+/g, "")
    .replace(/-/g, "");

  if (!normalized) return "";

  if (normalized.startsWith(countryCode)) {
    return normalized.slice(countryCode.length);
  }

  const countryDigits = getPhoneDigits(countryCode);
  if (normalized.startsWith(`+${countryDigits}`)) {
    return normalized.slice(countryDigits.length + 1);
  }

  if (normalized.startsWith("00")) {
    const digitsAfterInternationalPrefix = normalized.slice(2).replace(/\D/g, "");
    const matchedDialCode = allCountryDialCodeDigits.find((dialCode) =>
      digitsAfterInternationalPrefix.startsWith(dialCode)
    );

    if (matchedDialCode) {
      return digitsAfterInternationalPrefix.slice(matchedDialCode.length);
    }
  }

  if (normalized.startsWith("+")) {
    const digitsAfterInternationalPrefix = normalized.slice(1).replace(/\D/g, "");
    const matchedDialCode = allCountryDialCodeDigits.find((dialCode) =>
      digitsAfterInternationalPrefix.startsWith(dialCode)
    );

    if (matchedDialCode) {
      return digitsAfterInternationalPrefix.slice(matchedDialCode.length);
    }
  }

  return normalized;
};

const getPhoneSuggestionsRequest = async (getApi: (url: string) => Promise<any>) => {
  if (cachedPhoneSuggestions) {
    return cachedPhoneSuggestions;
  }

  if (phoneSuggestionsRequest === null) {
    phoneSuggestionsRequest = getApi(ApiUrl.userOrder.get_phoneSuggestions)
      .then((res) => {
        cachedPhoneSuggestions = normalizePhoneSuggestionsResponse(res?.data);
        return cachedPhoneSuggestions;
      })
      .catch(() => {
        cachedPhoneSuggestions = [];
        return [];
      })
      .finally(() => {
        phoneSuggestionsRequest = null;
      });
  }

  return phoneSuggestionsRequest;
};

export function PickupDetailsForm({
  hideSelfDropField,
  hidePackageDetails,
}: {
  hideSelfDropField?: boolean;
  hidePackageDetails?: boolean;
}) {
  const { values, setFieldValue } = useFormikContext<IUserPackageOrderPayload>();
  const pickupDateOptions = useMemo(
    () =>
      [0, 1, 2, 3].map((offset) => {
        const date = moment().add(offset, "days");
        return {
          value: date.format("YYYY-MM-DD"),
          label: offset === 0 ? "Today" : offset === 1 ? "Tomorrow" : date.format("MMMM D"),
        };
      }),
    []
  );

  return (
    <div className={"flex flex-col gap-2"}>
      <div className={" flex sm:items-center items-start sm:flex-row flex-col gap-2"}>
        {!hideSelfDropField && (
          <MyInput label={"Self drop-off at courier"} inputType={"checkbox"} name={`isSelfDrop`} />
        )}
        <MyInput label={"Shipment Includes Document?"} inputType={"checkbox"} name={`isDox`} />
      </div>
      {!values?.isSelfDrop && (
        <div className="flex flex-col gap-2 my-1">
          <MyInput
            minDate={new Date().toDateString()}
            maxDate={moment().add(30, "days").endOf("day").toDate().toDateString()}
            name={`pickupTimeSlot`}
            inputType={"date"}
            label={"Pickup time slot"}
          />
          <div className="flex flex-wrap gap-2 pt-1">
            {pickupDateOptions.map((option) => {
              const isActive = values?.pickupTimeSlot === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    void setFieldValue("pickupTimeSlot", option.value);
                  }}
                  className={`rounded-full border px-3 py-0.5 text-[10px] font-medium transition ${
                    isActive
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-ash-200 bg-white text-ash-600 hover:border-ash-300 hover:bg-ash-50"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
      <MyInput
        name={"specialInstructionByCustomer"}
        inputType={"text-area"}
        placeholder={"Enter instruction"}
        label={"Instruction"}
      />
      {!hidePackageDetails && (
        <div className={"flex flex-col gap-2"}>
          <span className={"font-medium text-sm"}>
            What to deliver <span className={"text-red-500"}>*</span>
          </span>
          <DeliveryDescriptionField />
          <MyInput
            name="itemsCustomer.0.weight"
            inputType="number"
            allowHalfStepOnly
            label={"Approx. weight K.G."}
            placeholder="Courier approx. weight"
            isRequired
          />
        </div>
      )}
    </div>
  );
}

export function usePhoneSuggestions({
  enabled = true,
  autoFetch = false,
}: {
  enabled?: boolean;
  autoFetch?: boolean;
} = {}) {
  const { getApi } = Api();
  const [suggestions, setSuggestions] = useState<string[]>(() => cachedPhoneSuggestions || []);
  const [isLoading, setIsLoading] = useState(false);

  const preload = async () => {
    if (!enabled) return cachedPhoneSuggestions || [];

    if (cachedPhoneSuggestions) {
      setSuggestions(cachedPhoneSuggestions);
      setIsLoading(false);
      return cachedPhoneSuggestions;
    }

    setIsLoading(true);
    const nextSuggestions = await getPhoneSuggestionsRequest(getApi);
    setSuggestions(nextSuggestions);
    setIsLoading(false);
    return nextSuggestions;
  };

  useEffect(() => {
    if (!enabled || !autoFetch) return;

    void preload();
  }, [enabled, autoFetch]);

  return { suggestions, isLoading, preload };
}

export function DeliveryDescriptionField() {
  const [field, meta, helpers] = useField<string>("itemsCustomer.0.description");
  const getSelectedItems = () =>
    (field.value || "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  const [suggestions, setSuggestions] = useState<string[]>(() =>
    getAvailableDeliveryDescriptionSuggestions(getSelectedItems())
  );
  const [isRefreshingSuggestions, setIsRefreshingSuggestions] = useState(false);
  const descriptionLength = (field.value || "").trim().length;
  const isFieldError = meta.touched && typeof meta?.error === "string";
  const shouldWarnLength = descriptionLength > 0 && descriptionLength < 3;

  const appendSuggestion = (suggestion: string) => {
    const parts = getSelectedItems();
    const normalizedParts = new Set(parts.map((item) => item.toLowerCase()));

    if (normalizedParts.has(suggestion.toLowerCase())) return;

    const nextValue = [...parts, suggestion].join(", ");
    if (nextValue.length > 100) return;
    void helpers.setTouched(true);
    void helpers.setValue(nextValue);
    setIsRefreshingSuggestions(true);
    window.setTimeout(() => {
      setSuggestions(getAvailableDeliveryDescriptionSuggestions([...parts, suggestion]));
      setIsRefreshingSuggestions(false);
    }, 140);
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="relative">
        <MyInput
          name="itemsCustomer.0.description"
          inputType="text-area"
          placeholder="Type items and use quick picks below"
          autoSize={{ minRows: 2, maxRows: 2 }}
          isRequired
          maxLength={100}
          hideErrorState
          className="bg-transparent !pr-14 !pb-6"
        />
        <div
          className={`pointer-events-none absolute bottom-1.5 right-2.5 text-[10px] leading-none ${
            shouldWarnLength || isFieldError ? "text-red-500" : "text-ash-500"
          }`}
        >
          {descriptionLength}/100
        </div>
      </div>
      <div
        className={`flex gap-1.5 overflow-x-auto whitespace-nowrap pb-1 hide-scrollbar transition-all duration-200 ${
          isRefreshingSuggestions ? "translate-y-0.5 opacity-50" : "translate-y-0 opacity-100"
        }`}
      >
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => appendSuggestion(suggestion)}
            className={accentChipClassName}
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}

export function ShipperPhoneSuggestions({
  country,
  enabled = true,
  showSkeletonWhileLoading = false,
}: {
  country?: CountryType;
  enabled?: boolean;
  showSkeletonWhileLoading?: boolean;
}) {
  const { suggestions, isLoading } = usePhoneSuggestions({ enabled, autoFetch: true });
  const [field, , helpers] = useField<string | undefined>("shipper.phone");
  const countryCode = CountryPhoneCodes[country || CountryType.NEPAL];
  const normalizedCurrentValue = useMemo(
    () => normalizeSuggestedPhoneForCountry(field.value, countryCode),
    [countryCode, field.value]
  );

  useEffect(() => {
    const currentValue = String(field.value || "");
    if (!currentValue || currentValue === normalizedCurrentValue) return;
    void helpers.setValue(normalizedCurrentValue);
  }, [field.value, helpers, normalizedCurrentValue]);

  const visibleSuggestions = useMemo(() => {
    const seen = new Set<string>();

    return suggestions.filter((suggestion) => {
      const normalized = normalizeSuggestedPhoneForCountry(suggestion, countryCode);
      if (!normalized || normalized === normalizedCurrentValue || seen.has(normalized)) {
        return false;
      }

      seen.add(normalized);
      return true;
    });
  }, [countryCode, normalizedCurrentValue, suggestions]);

  if (showSkeletonWhileLoading && isLoading && !visibleSuggestions.length) {
    return (
      <div className="flex flex-wrap gap-2 pt-1">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="h-7 w-[104px] animate-pulse rounded-full border border-[#E5E7EB] bg-[linear-gradient(90deg,#F8FAFC_0%,#EEF2F7_50%,#F8FAFC_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]"
          />
        ))}
      </div>
    );
  }

  if (!visibleSuggestions.length) return null;

  return (
    <div className="flex flex-wrap gap-2 pt-1">
      {visibleSuggestions.map((suggestion) => {
        const normalized = normalizeSuggestedPhoneForCountry(suggestion, countryCode);
        return (
          <button
            key={suggestion}
            type="button"
            onClick={() => {
              void helpers.setTouched(true);
              void helpers.setValue(normalized);
            }}
            className={softChipClassName}
          >
            {`${countryCode}-${normalized}`}
          </button>
        );
      })}
    </div>
  );
}
