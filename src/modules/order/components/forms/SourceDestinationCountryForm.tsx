import React, { useEffect, useMemo, useRef } from "react";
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
  const hasRequestedCountriesRef = useRef(false);
  const lastDeliveryTypeRequestRef = useRef<string>("");
  const getCourierCountryHandlerRef = useRef(getCourierCountryHandler);
  const getDeliveryTypeHandlerRef = useRef(getDeliveryTypeHandler);
  const shouldShowDeliveryType = !onlyCountry || isFIT;

  getCourierCountryHandlerRef.current = getCourierCountryHandler;
  getDeliveryTypeHandlerRef.current = getDeliveryTypeHandler;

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
    if (hasRequestedCountriesRef.current) return;
    hasRequestedCountriesRef.current = true;
    void getCourierCountryHandlerRef.current();
  }, []);

  useEffect(() => {
    void (async () => {
      if (!shouldShowDeliveryType) return;
      if (!(values?.sourceCountry && values?.destinationCountry)) return;
      const requestKey = `${values.sourceCountry}-${values.destinationCountry}`;
      if (lastDeliveryTypeRequestRef.current === requestKey) return;
      lastDeliveryTypeRequestRef.current = requestKey;
      await getDeliveryTypeHandlerRef.current(values.sourceCountry, values.destinationCountry, {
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
