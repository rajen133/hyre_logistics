import React, { useEffect, useMemo } from "react";
import { useFormikContext } from "formik";

import { MyInput } from "components";
import { CountryType, IOrder } from "interfaces";
import { capitalizeFirstLetter, getDeliveryTypeOptions } from "utils";
import { useApiManager } from "hooks";

export const SourceDestinationCountryForm = ({
  onlyCountry,
  hideLabel,
  isDeliveryTypeOptional,
  isFIT,
}: {
  onlyCountry?: boolean;
  hideLabel?: boolean;
  isDeliveryTypeOptional?: boolean;
  isFIT?: boolean;
}) => {
  const { values, setFieldValue } = useFormikContext<IOrder>();
  const { courierCountry, getCourierCountryHandler, getDeliveryTypeHandler, deliveryTypes } =
    useApiManager();
  const shouldShowDeliveryType = !onlyCountry || isFIT;

  const sourceCountryOptions = useMemo(() => Object.keys(courierCountry || {}), [courierCountry]);

  const destinationCountryOptions = useMemo(() => {
    const selectedSourceCountry = values?.sourceCountry;
    if (isFIT) {
      return Object.values(CountryType || {}).filter(
        (country) => country !== selectedSourceCountry
      );
    }

    return (courierCountry?.[selectedSourceCountry] || []).filter(
      (country) => country !== selectedSourceCountry
    );
  }, [courierCountry, isFIT, values?.sourceCountry]);

  useEffect(() => {
    void (async () => {
      if (!values?.sourceCountry) return;
      if (values?.destinationCountry) return;
      await setFieldValue("destinationCountry", destinationCountryOptions?.[0] || "");
    })();
  }, [destinationCountryOptions, setFieldValue, values?.destinationCountry, values?.sourceCountry]);

  useEffect(() => {
    void (async () => {
      if (values?.sourceCountry) return;
      await setFieldValue("sourceCountry", sourceCountryOptions?.[0] || "");
    })();
  }, [setFieldValue, sourceCountryOptions, values?.sourceCountry]);

  useEffect(() => {
    void getCourierCountryHandler();
  }, []);

  useEffect(() => {
    void (async () => {
      if (!shouldShowDeliveryType) return;
      if (!(values?.sourceCountry && values?.destinationCountry)) return;
      await getDeliveryTypeHandler(values.sourceCountry, values.destinationCountry, {
        isFIT,
      });
    })();
  }, [isFIT, shouldShowDeliveryType, values?.destinationCountry, values?.sourceCountry]);

  return (
    <>
      <MyInput
        name={"sourceCountry"}
        inputType={"select"}
        inputSize={onlyCountry ? "large" : "middle"}
        label={!hideLabel && "Source country"}
        isRequired
        onChange={() => {
          void setFieldValue("destinationCountry", "");
        }}
        placeholder={"Source country"}
        options={sourceCountryOptions?.map((country) => ({
          value: country,
          label: capitalizeFirstLetter(country),
        }))}
        allowClear={false}
      />
      <MyInput
        inputSize={onlyCountry ? "large" : "middle"}
        name={"destinationCountry"}
        label={!hideLabel && "Destination country"}
        inputType={"select"}
        placeholder={"Destination country"}
        isRequired
        options={destinationCountryOptions?.map((country) => ({
          value: country,
          label: capitalizeFirstLetter(country),
        }))}
        allowClear={false}
      />
      {shouldShowDeliveryType && (
        <MyInput
          inputSize={"large"}
          label={!hideLabel && "Delivery type"}
          name={"deliveryType"}
          inputType={"select"}
          isRequired={!isDeliveryTypeOptional}
          placeholder={"Delivery type"}
          options={getDeliveryTypeOptions(deliveryTypes?.docs)}
        />
      )}
    </>
  );
};
