import React, { useContext } from "react";
import { PageTemplate } from "components";
import { PageLinks } from "constant";
import { CourierRateContext } from "../context";
import { Form, Formik, FormikHelpers } from "formik";
import {
  CourierRateFormik,
  mapCourierRatesToPayload,
  mapPayloadToCourierRates,
} from "../helpers";
import { EditCourierRateForm } from "../components";
import { ICourierRateForm } from "../interface";
import { useAuthorization } from "hooks";
import { useSearchParams } from "react-router-dom";

function EditCourierRatePage() {
  const { editHandler, getListHandler, lists } =
    useContext(CourierRateContext);
  const { currentVendorId } = useAuthorization();
  const [searchParams] = useSearchParams();
  const modeParam = searchParams.get("mode");
  const mode = modeParam === "create" ? "create" : "edit";
  const onSubmit = async (
    values: ICourierRateForm,
    helpers: FormikHelpers<any>,
  ) => {
    try {
      const selectedCountry = values?.country?.[
        values?.selectedCountryIndex
      ];
      if (!selectedCountry) {
        helpers?.setFieldError("vendor", "Select a country to continue");
        return;
      }
      const deliveryList = selectedCountry?.delivery || [];
      const selectedDelivery =
        deliveryList?.[values?.selectedDeliveryIndex];
      if (!selectedDelivery) {
        helpers?.setFieldError(
          `country.${values?.selectedCountryIndex}.delivery.${values?.selectedDeliveryIndex}.deliveryType`,
          "Select a delivery type to continue",
        );
        return;
      }

      const duplicateCountry = values?.country?.some(
        (country, index) =>
          index !== Number(values?.selectedCountryIndex) &&
          country?.destinationCountry === selectedCountry?.destinationCountry,
      );
      if (duplicateCountry) {
        helpers?.setFieldError(
          `country.${values?.selectedCountryIndex}.destinationCountry`,
          "Destination country already exists for this vendor",
        );
        return;
      }

      if (mode === "create" && lists?.docs?.length) {
        const existingCountries = mapCourierRatesToPayload(lists?.docs);
        const alreadyExists = existingCountries?.some(
          (country) =>
            country?.destinationCountry ===
            selectedCountry?.destinationCountry,
        );
        if (alreadyExists) {
          helpers?.setFieldError(
            `country.${values?.selectedCountryIndex}.destinationCountry`,
            "Destination country already exists for this vendor",
          );
          return;
        }
      }

      const rateSlabs = selectedDelivery?.rateSlab || [];
      let hasRateSlabError = false;
      const normalizedRateSlabs = rateSlabs.map((slab, index) => ({
        index,
        min: Number(slab?.minKG),
        max: Number(slab?.maxKG),
      }));
      normalizedRateSlabs.forEach((slab) => {
        if (Number.isNaN(slab?.min) || Number.isNaN(slab?.max)) return;
        if (slab?.min > slab?.max) {
          helpers?.setFieldError(
            `country.${values?.selectedCountryIndex}.delivery.${values?.selectedDeliveryIndex}.rateSlab.${slab.index}.maxKG`,
            "Max KG must be greater than or equal to Min KG",
          );
          hasRateSlabError = true;
        }
      });
      const sortedSlabs = [...normalizedRateSlabs].sort(
        (a, b) => a.min - b.min,
      );
      for (let i = 1; i < sortedSlabs.length; i += 1) {
        const previous = sortedSlabs[i - 1];
        const current = sortedSlabs[i];
        if (
          Number.isNaN(previous?.max) ||
          Number.isNaN(current?.min)
        ) {
          continue;
        }
        if (current.min < previous.max) {
          helpers?.setFieldError(
            `country.${values?.selectedCountryIndex}.delivery.${values?.selectedDeliveryIndex}.rateSlab.${current.index}.minKG`,
            "Rate slabs cannot overlap",
          );
          hasRateSlabError = true;
        }
      }
      if (hasRateSlabError) return;

      const comboKey = (delivery: any) =>
        `${delivery?.deliveryType || ""}__${delivery?.carrierId || ""}`;
      const duplicateMap = new Map<string, number>();

      deliveryList.forEach((delivery) => {
        const key = comboKey(delivery);
        duplicateMap.set(key, (duplicateMap.get(key) || 0) + 1);
      });

      const selectedKey = comboKey(selectedDelivery);
      if (
        selectedDelivery?.deliveryType &&
        selectedDelivery?.carrierId &&
        (duplicateMap.get(selectedKey) || 0) > 1
      ) {
        helpers?.setFieldError(
          `country.${values?.selectedCountryIndex}.delivery.${values?.selectedDeliveryIndex}.carrierId`,
          "Carrier with same delivery type already exists",
        );
        helpers?.setFieldError(
          `country.${values?.selectedCountryIndex}.delivery.${values?.selectedDeliveryIndex}.deliveryType`,
          "Delivery type with same carrier already exists",
        );
        return;
      }

      const payload = mapPayloadToCourierRates(values);
      await CourierRateFormik.validationSchema.validate(payload, {
        abortEarly: false,
      });

      await editHandler(payload, {
        onSuccess: async () => {
          await getListHandler({
            vendor: values?.vendor,
          });
        },
      });
    } catch (err) {
      err.inner.forEach((e: any) => {
        const selectedCountryIndex = values?.selectedCountryIndex;
        const selectedDeliveryIndex = values?.selectedDeliveryIndex;
        const fieldPathMap = {
          vendor: `vendor`,
          destinationCountry: `country.${selectedCountryIndex}.destinationCountry`,
          sourceCountry: `country.${selectedCountryIndex}.sourceCountry`,
          deliveryType: `country.${selectedCountryIndex}.delivery.${selectedDeliveryIndex}.deliveryType`,
          carrierId: `country.${selectedCountryIndex}.delivery.${selectedDeliveryIndex}.carrierId`,
          baseChargeCommission: `country.${selectedCountryIndex}.delivery.${selectedDeliveryIndex}.baseChargeCommission`,
          estimatedDeliveryTimeMin: `country.${selectedCountryIndex}.delivery.${selectedDeliveryIndex}.estimatedDeliveryTimeMin`,
          estimatedDeliveryTimeMax: `country.${selectedCountryIndex}.delivery.${selectedDeliveryIndex}.estimatedDeliveryTimeMax`,
          baseCharge: `country.${selectedCountryIndex}.delivery.${selectedDeliveryIndex}.baseCharge`,
        };

        // Check if the error path is in the map, otherwise handle `rateSlab`
        const fieldPath =
          fieldPathMap[e?.path] ??
          (e?.path?.startsWith("rateSlab")
            ? `country.${selectedCountryIndex}.delivery.${selectedDeliveryIndex}.${e?.path}`
            : null);

        if (fieldPath) {
          helpers?.setFieldError(fieldPath, e?.message);
        } else {
          console.warn("Error on courier rate form", e?.path, e?.message);
        }
      });
    }
  };
  return (
    <PageTemplate
      backLink={PageLinks.dashboard.more}
      title={"Manage Courier Rate"}
    >
      <Formik
        enableReinitialize
        initialValues={CourierRateFormik.initialValues({
          vendor: currentVendorId,
        })}
        onSubmit={onSubmit}
      >
        <Form className={"h-full overflow-y-scroll hide-scrollbar"}>
          <EditCourierRateForm />
        </Form>
      </Formik>
    </PageTemplate>
  );
}

export default EditCourierRatePage;
