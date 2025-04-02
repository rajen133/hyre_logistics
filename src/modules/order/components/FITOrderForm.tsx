import React, { useEffect, useMemo } from "react";
import {
  InvoiceForm,
  ManageConsigneeDetails,
  ManageShipperDetails,
  PickupDetailsForm,
  VendorPackageBulkForm,
} from "./Forms";
import { MyFormSubmitButton, MyInput } from "components";
import { getCountryOptions } from "utils";
import { useApiManager } from "hooks";
import { useFormikContext } from "formik";
import { IOrder } from "interfaces";

function FitOrderForm() {
  const { values, setFieldValue } = useFormikContext<IOrder>();
  const { getCourierCountryHandler, isCourierCountryLoading, courierCountry } =
    useApiManager();
  useEffect(() => {
    getCourierCountryHandler();
  }, []);
  const SourceCountry = useMemo(() => {
    return Object.keys(courierCountry || {});
  }, [isCourierCountryLoading, courierCountry]);

  const DestinationCountry = useMemo(() => {
    return courierCountry?.[values?.sourceCountry] || [];
  }, [isCourierCountryLoading, courierCountry, values?.sourceCountry]);

  useEffect(() => {
    (async () => {
      if (!values?.sourceCountry) return;
      if (values?.destinationCountry) return;
      await setFieldValue("destinationCountry", DestinationCountry?.[0] || "");
    })();
  }, [SourceCountry, DestinationCountry, values?.sourceCountry]);
  useEffect(() => {
    (async () => {
      if (values?.sourceCountry) return;
      await setFieldValue("sourceCountry", SourceCountry?.[0] || "");
    })();
  }, [SourceCountry]);

  return (
    <div className={"flex flex-col gap-5"}>
      <div className={"grid grid-cols-2 gap-10"}>
        <div className={"flex flex-col gap-2"}>
          <div
            className={
              "grid grid-cols-2 items-start gap-5 border p-3 rounded-md"
            }
          >
            <MyInput
              name={"sourceCountry"}
              inputType={"select"}
              label={"Source country"}
              isRequired
              placeholder={"Select country"}
              options={SourceCountry?.map((e) => ({
                value: e,
                label: e,
              }))}
            />{" "}
            <MyInput
              name={"destinationCountry"}
              inputType={"select"}
              label={"Destination country"}
              placeholder={"Select country"}
              isRequired
              options={DestinationCountry?.map((e) => ({
                value: e,
                label: e,
              }))}
            />
          </div>
          <div className={"border rounded-md"}>
            <PickupDetailsForm hideSelfDropField />
          </div>
        </div>

        <div className={"flex flex-col gap-2"}>
          <div className={"flex flex-col gap-2"}>
            <span className={"text-sm"}>Consignee Details</span>
            <ManageConsigneeDetails />
          </div>{" "}
          <div className={"flex flex-col gap-2"}>
            <span className={"text-sm"}>Shipper Details</span>
            <ManageShipperDetails />
          </div>
        </div>
      </div>
      <div className={"flex flex-col gap-5"}>
        <VendorPackageBulkForm />
        <InvoiceForm />
        <MyFormSubmitButton />
      </div>
    </div>
  );
}

export default FitOrderForm;
