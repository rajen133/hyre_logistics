import React, { useContext } from "react";
import { Modal } from "antd";
import { MyButton, PageTemplate } from "components";
import { PageLinks } from "constant";
import { CourierRateContext } from "../context";
import { Form, Formik, FormikHelpers } from "formik";
import { CourierRateFormik, mapPayloadToCourierRates } from "../helpers";
import { EditCourierRateForm } from "../components";
import { ICourierDeliveryRateForm, ICourierRateForm } from "../interface";
import { useAuthorization } from "hooks";
import { ICourierRate } from "interfaces";
import { ValidationError } from "yup";
import { useLocation, useNavigate } from "react-router-dom";

function EditCourierRatePage() {
  const { editHandler } = useContext(CourierRateContext);
  const { currentVendorId, isVendor } = useAuthorization();
  const navigate = useNavigate();
  const location = useLocation();
  const confirmUpdate = () =>
    new Promise<boolean>((resolve) => {
      Modal.confirm({
        title: "Confirm update",
        content: "Are you sure you want to update this courier rate?",
        centered: true,
        okText: "Update",
        cancelText: "Cancel",
        onOk: () => resolve(true),
        onCancel: () => resolve(false),
      });
    });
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
    const nextDelivery = {
      _id: rate?._id,
      deliveryType: rate?.deliveryType,
      carrierId: rate?.carrierId,
      baseCharge: rate?.baseCharge,
      baseChargeCommission: rate?.baseChargeCommission,
      estimatedDeliveryTimeMin: rate?.estimatedDeliveryTimeMin,
      estimatedDeliveryTimeMax: rate?.estimatedDeliveryTimeMax,
      rateSlab: rate?.rateSlab || [],
      benefits: rate?.benefits || [],
      isNew: false,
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
  const onSubmit = async (values: ICourierRateForm, helpers: FormikHelpers<ICourierRateForm>) => {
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
          const mode = res?.mode as "create" | "update";
          const rate = res?.data as ICourierRate;
          if (rate && mode) {
            await applyRateResponse(rate, values, helpers, mode);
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
        };

        // Check if the error path is in the map, otherwise handle `rateSlab`
        const fieldPath =
          (e.path ? fieldPathMap[e.path] : undefined) ??
          (e.path?.startsWith("rateSlab")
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
      backLink={PageLinks.vendor.courierRate}
      title={"Manage Courier Rate"}
      titleRightChildren={
        !isVendor ? (
          <MyButton
            name="Cancel"
            variant="outlined"
            onClick={() => navigate(`${PageLinks.vendor.courierRate}${location.search}`)}
          />
        ) : undefined
      }
    >
      <Formik
        enableReinitialize
        initialValues={CourierRateFormik.initialValues({
          vendor: currentVendorId,
          mode: "view",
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
