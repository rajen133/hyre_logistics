import React, { useMemo } from "react";
import { useFormikContext } from "formik";
import moment from "moment";

import { MyInput } from "components";
import { IUserPackageOrderPayload } from "interfaces";

import { getWeightRangeOptions } from "utils";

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
          <MyInput
            name="itemsCustomer.0.description"
            inputType="text-area"
            placeholder="Contents of Parcel: Clothing, dried meat, and other miscellaneous items."
            isRequired
            options={getWeightRangeOptions()}
          />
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
