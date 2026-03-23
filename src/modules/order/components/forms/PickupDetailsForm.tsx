import React, { useMemo, useState } from "react";
import { useField, useFormikContext } from "formik";
import moment from "moment";

import { MyInput } from "components";
import { IUserPackageOrderPayload } from "interfaces";

import { getAvailableDeliveryDescriptionSuggestions } from "../../helpers";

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
            className="shrink-0 rounded-full border border-ash-200 bg-ash-50 px-2.5 py-0.5 text-[11px] font-medium text-primary transition hover:bg-ash-100"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}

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
        <div className="flex flex-col gap-2">
          <MyInput
            minDate={new Date().toDateString()}
            name={`pickupTimeSlot`}
            inputType={"date"}
            isRequired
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
                  className={`rounded-full border px-3 py-1.5 text-[11px] font-medium transition ${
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
