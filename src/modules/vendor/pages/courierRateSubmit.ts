import { FormikHelpers } from "formik";
import { ICourierDeliveryRateForm, ICourierRateForm } from "../interface";
import { CourierRateFormik, mapPayloadToCourierRates } from "../helpers";
import { ICourierRate } from "interfaces";
import { ValidationError } from "yup";

const applyRateResponse = async (
  rate: ICourierRate,
  values: ICourierRateForm,
  helpers: FormikHelpers<ICourierRateForm>,
  mode: "create" | "update"
) => {
  const nextCountries = [...(values?.country || [])];
  const countryIndex = nextCountries.findIndex(
    (country) => country?.destinationCountry === rate?.destinationCountry
  );
  const nextDelivery: ICourierDeliveryRateForm = {
    _id: rate?._id,
    deliveryType: rate?.deliveryType,
    carrierId: rate?.carrierId,
    baseCharge: rate?.baseCharge,
    baseChargeCommission: rate?.baseChargeCommission,
    estimatedDeliveryTimeMin: rate?.estimatedDeliveryTimeMin,
    estimatedDeliveryTimeMax: rate?.estimatedDeliveryTimeMax,
    perPackageMaxWeight: rate?.perPackageMaxWeight,
    validUntil: rate?.validUntil || null,
    validUntilTimezone: rate?.validUntilTimezone || null,
    rateSlab: rate?.rateSlab || [],
    benefits: rate?.benefits || [],
    isNew: false,
    restrictedGroupIds: rate?.restrictedGroupIds || [],
  };

  let nextCountryIndex = countryIndex;
  let nextDeliveryIndex = -1;

  if (countryIndex === -1) {
    nextCountries.push({
      destinationCountry: rate?.destinationCountry,
      sourceCountry: rate?.sourceCountry,
      isNew: false,
      delivery: [nextDelivery],
    });
    nextCountryIndex = nextCountries.length - 1;
    nextDeliveryIndex = 0;
  } else {
    const existingCountry = nextCountries[countryIndex];
    const deliveryList = [...(existingCountry?.delivery || [])];
    const deliveryIndex = deliveryList.findIndex(
      (delivery) =>
        delivery?._id === rate?._id ||
        (delivery?.deliveryType === rate?.deliveryType && delivery?.carrierId === rate?.carrierId)
    );
    if (deliveryIndex === -1) {
      deliveryList.push(nextDelivery);
      nextDeliveryIndex = deliveryList.length - 1;
    } else {
      deliveryList[deliveryIndex] = {
        ...deliveryList[deliveryIndex],
        ...nextDelivery,
        isNew: false,
      };
      nextDeliveryIndex = deliveryIndex;
    }
    nextCountries[countryIndex] = {
      ...existingCountry,
      destinationCountry: rate?.destinationCountry,
      sourceCountry: rate?.sourceCountry,
      isNew: false,
      delivery: deliveryList,
    };
  }

  await helpers.setFieldValue("country", nextCountries);
  await helpers.setFieldValue("activeCountryId", rate?.destinationCountry || "");
  await helpers.setFieldValue("activeDeliveryTypeId", rate?._id || rate?.deliveryType || "");
  const nextMode = "view";
  await helpers.setFieldValue("mode", nextMode);

  if (mode === "create") {
    await helpers.setFieldValue("selectedCountryIndex", String(nextCountryIndex));
    await helpers.setFieldValue("selectedDeliveryIndex", String(nextDeliveryIndex));
  }
};

type CourierRateSubmitDeps = {
  confirmUpdate: () => Promise<boolean>;
  editHandler: (
    payload: Partial<ICourierRate>,
    cb: { onSuccess: (res: { mode?: "create" | "update"; data?: ICourierRate }) => Promise<void> }
  ) => Promise<void>;
  onAfterSuccess?: () => void;
};

const createCourierRateSubmitHandler = ({
  confirmUpdate,
  editHandler,
  onAfterSuccess,
}: CourierRateSubmitDeps) => {
  return async (values: ICourierRateForm, helpers: FormikHelpers<ICourierRateForm>) => {
    try {
      const selectedCountry = values?.country?.[values?.selectedCountryIndex];
      const deliveryList = selectedCountry?.delivery || [];
      const comboKey = (delivery: ICourierDeliveryRateForm | undefined) =>
        `${delivery?.deliveryType || ""}__${delivery?.carrierId || ""}`;
      const duplicateMap = new Map<string, number>();

      deliveryList.forEach((delivery) => {
        const key = comboKey(delivery);
        duplicateMap.set(key, (duplicateMap.get(key) || 0) + 1);
      });

      const selectedDelivery = deliveryList?.[values?.selectedDeliveryIndex];
      const selectedKey = comboKey(selectedDelivery);
      if (
        selectedDelivery?.deliveryType &&
        selectedDelivery?.carrierId &&
        (duplicateMap.get(selectedKey) || 0) > 1
      ) {
        helpers?.setFieldError(
          `country.${values?.selectedCountryIndex}.delivery.${values?.selectedDeliveryIndex}.carrierId`,
          "Carrier with same delivery type already exists"
        );
        helpers?.setFieldError(
          `country.${values?.selectedCountryIndex}.delivery.${values?.selectedDeliveryIndex}.deliveryType`,
          "Delivery type with same carrier already exists"
        );
        return;
      }

      const payload = mapPayloadToCourierRates(values);
      if (payload?._id) {
        const shouldUpdate = await confirmUpdate();
        if (!shouldUpdate) return;
      }
      await CourierRateFormik.validationSchema.validate(payload, {
        abortEarly: false,
      });

      await editHandler(payload, {
        onSuccess: async (res) => {
          const mode = res?.mode;
          const rate = res?.data;
          if (rate && mode) {
            await applyRateResponse(rate, values, helpers, mode);
          }
          if (onAfterSuccess) {
            onAfterSuccess();
          }
        },
      });
    } catch (err: unknown) {
      if (!(err instanceof ValidationError)) {
        throw err;
      }
      err.inner.forEach((e) => {
        const selectedCountryIndex = values?.selectedCountryIndex;
        const selectedDeliveryIndex = values?.selectedDeliveryIndex;
        const fieldPathMap: Record<string, string> = {
          vendor: `vendor`,
          destinationCountry: `country.${selectedCountryIndex}.destinationCountry`,
          sourceCountry: `country.${selectedCountryIndex}.sourceCountry`,
          deliveryType: `country.${selectedCountryIndex}.delivery.${selectedDeliveryIndex}.deliveryType`,
          carrierId: `country.${selectedCountryIndex}.delivery.${selectedDeliveryIndex}.carrierId`,
          baseChargeCommission: `country.${selectedCountryIndex}.delivery.${selectedDeliveryIndex}.baseChargeCommission`,
          estimatedDeliveryTimeMin: `country.${selectedCountryIndex}.delivery.${selectedDeliveryIndex}.estimatedDeliveryTimeMin`,
          estimatedDeliveryTimeMax: `country.${selectedCountryIndex}.delivery.${selectedDeliveryIndex}.estimatedDeliveryTimeMax`,
          baseCharge: `country.${selectedCountryIndex}.delivery.${selectedDeliveryIndex}.baseCharge`,
          perPackageMaxWeight: `country.${selectedCountryIndex}.delivery.${selectedDeliveryIndex}.perPackageMaxWeight`,
          validUntil: `country.${selectedCountryIndex}.delivery.${selectedDeliveryIndex}.validUntil`,
          validUntilTimezone: `country.${selectedCountryIndex}.delivery.${selectedDeliveryIndex}.validUntilTimezone`,
        };

        const fieldPath =
          (e.path ? fieldPathMap[e.path] : undefined) ??
          (e.path?.startsWith("rateSlab")
            ? `country.${selectedCountryIndex}.delivery.${selectedDeliveryIndex}.${e?.path}`
            : null);

        if (fieldPath) {
          helpers?.setFieldError(fieldPath, e?.message);
          void helpers?.setFieldTouched(fieldPath, true, false);
        } else {
          console.warn("Error on courier rate form", e?.path, e?.message);
        }
      });
    }
  };
};

export { createCourierRateSubmitHandler };
