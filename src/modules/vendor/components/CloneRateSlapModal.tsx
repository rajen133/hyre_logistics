import React, { useContext, useEffect, useMemo, useRef } from "react";
import { Form, Formik } from "formik";
import { MyFormSubmitButton, MyInput, MyModal } from "components";
import { useAppContext } from "context/AppContext";
import { OptionContext } from "context";
import { CourierRateContext } from "../context";
import {
  getCarrierOptions,
  getCountryOptions,
  getDeliveryTypeOptions,
  getVendorOptions,
} from "utils";
import * as yup from "yup";
import { sortVendorsByName } from "./courierRateFormUtils";
import { DEFAULT_TIMEZONE } from "constant";
import moment from "moment";
import { ICourierRate } from "interfaces";
import { formatCourierRateValidityDateTime, getSupportedTimezones } from "./courierRateFormUtils";

type CloneRateFormValues = {
  vendor?: string;
  deliveryType?: string;
  sourceCountry?: string;
  destinationCountry?: string;
  courierRateID: string;
  carrierId?: string;
  useSourceValidity?: boolean;
  setNewValidity?: boolean;
  validUntil?: string | null;
  validUntilTimezone?: string | null;
};

type CloneRateSlapModalProps = {
  rateSlab: string;
  vendor?: string;
  closeHandler(): void;
  sourceCountry?: string;
  destinationCountry?: string;
  deliveryType?: string;
};

const CloneRateSlapModal = ({
  rateSlab,
  vendor,
  closeHandler,
  destinationCountry,
  sourceCountry,
  deliveryType,
}: CloneRateSlapModalProps) => {
  const {
    options: { carriers, deliveryTypes, vendors },
  } = useContext(OptionContext);
  const sortedVendors = useMemo(() => sortVendorsByName(vendors), [vendors]);
  const {
    handler: { setSuccess },
  } = useAppContext();
  const { cloneRateSlapHandler, getListHandler, lists } = useContext(CourierRateContext);
  const fetchedVendorRef = useRef<string>("");

  useEffect(() => {
    if (!vendor) return;
    if (fetchedVendorRef.current === vendor) return;
    fetchedVendorRef.current = vendor;
    void getListHandler({ vendor });
  }, [getListHandler, vendor]);

  const sourceRate = useMemo(() => {
    return (lists?.docs || []).find((rate: ICourierRate) => rate?._id === rateSlab);
  }, [lists?.docs, rateSlab]);

  const hasExpiredSourceValidity = useMemo(() => {
    if (!sourceRate?.validUntil) return false;
    return (
      moment(sourceRate.validUntil).isValid() && moment(sourceRate.validUntil).isBefore(moment())
    );
  }, [sourceRate?.validUntil]);

  const canReuseSourceValidity = !hasExpiredSourceValidity;

  const carrierOptions = useMemo(() => {
    const activeCarriers = (carriers || []).filter((carrier) => carrier?.isActive !== false);
    const sourceCarrier = sourceRate?.carrierId
      ? carriers?.find((carrier) => carrier?._id === sourceRate.carrierId)
      : undefined;

    const carrierList = sourceCarrier ? [sourceCarrier, ...activeCarriers] : activeCarriers;

    return getCarrierOptions(
      [...carrierList]
        .sort((a, b) =>
          (a?.name || "").localeCompare(b?.name || "", undefined, { sensitivity: "base" })
        )
        .filter(
          (carrier, index, array) => array.findIndex((item) => item?._id === carrier?._id) === index
        )
    );
  }, [carriers, sourceRate?.carrierId]);

  const onSubmitHandler = async (values: CloneRateFormValues) => {
    const payload: CloneRateFormValues = {
      ...values,
      carrierId: values?.carrierId || undefined,
    };
    if (!payload.carrierId) {
      delete payload.carrierId;
    }
    if (hasExpiredSourceValidity) {
      if (payload.setNewValidity) {
        payload.validUntilTimezone = payload.validUntilTimezone || DEFAULT_TIMEZONE;
      } else {
        payload.validUntil = null;
        payload.validUntilTimezone = null;
      }
    } else if (payload.useSourceValidity) {
      delete payload.validUntil;
      delete payload.validUntilTimezone;
    } else {
      payload.validUntil = null;
      payload.validUntilTimezone = null;
    }
    await cloneRateSlapHandler(payload, {
      onSuccess: async () => {
        await getListHandler({ vendor: values?.vendor, forceRefresh: true });
        setSuccess("Courier rate cloned successfully");
        closeHandler();
      },
    });
  };
  return (
    <MyModal onCancel={closeHandler} title={"Clone Rate Slap"}>
      <Formik
        enableReinitialize
        initialValues={{
          vendor: vendor,
          deliveryType: deliveryType,
          sourceCountry: sourceCountry,
          destinationCountry: destinationCountry,
          courierRateID: rateSlab,
          carrierId: sourceRate?.carrierId,
          useSourceValidity: canReuseSourceValidity,
          setNewValidity: false,
          validUntil: canReuseSourceValidity ? sourceRate?.validUntil || null : null,
          validUntilTimezone: canReuseSourceValidity
            ? sourceRate?.validUntilTimezone || DEFAULT_TIMEZONE
            : DEFAULT_TIMEZONE,
        }}
        validationSchema={yup.object().shape({
          vendor: yup.string().required(" "),
          deliveryType: yup.string().required(" "),
          sourceCountry: yup.string().required(" "),
          destinationCountry: yup.string().required(" "),
          courierRateID: yup.string().required(" "),
          carrierId: yup.string().nullable().optional(),
          useSourceValidity: yup.boolean().optional(),
          setNewValidity: yup.boolean().optional(),
          validUntil: yup
            .string()
            .nullable()
            .when("setNewValidity", {
              is: true,
              then: (schema) => schema.required(" "),
              otherwise: (schema) => schema.nullable().optional(),
            }),
          validUntilTimezone: yup
            .string()
            .nullable()
            .when("setNewValidity", {
              is: true,
              then: (schema) => schema.required(" "),
              otherwise: (schema) => schema.nullable().optional(),
            }),
        })}
        onSubmit={onSubmitHandler}
      >
        {({ values, setFieldValue }) => (
          <Form className={"flex flex-col gap-2"}>
            <MyInput
              label={"Vendor"}
              name={"vendor"}
              isRequired
              inputType={"select"}
              options={getVendorOptions(sortedVendors)}
            />{" "}
            <MyInput
              label={"Source"}
              name={"sourceCountry"}
              isRequired
              inputType={"select"}
              options={getCountryOptions().filter((o) => o.value !== values.destinationCountry)}
            />{" "}
            <MyInput
              label={"Destination"}
              name={"destinationCountry"}
              isRequired
              inputType={"select"}
              options={getCountryOptions().filter((o) => o.value !== values.sourceCountry)}
            />{" "}
            <MyInput
              label={"Delivery Type"}
              name={"deliveryType"}
              isRequired
              inputType={"select"}
              options={getDeliveryTypeOptions(deliveryTypes)}
            />
            <MyInput
              label={"Carrier"}
              name={"carrierId"}
              inputType={"select"}
              options={carrierOptions}
              placeholder={"Select carrier"}
            />
            {canReuseSourceValidity ? (
              <div className="rounded-md border border-gray-200 bg-gray-50 p-3 flex flex-col gap-2">
                <MyInput
                  label={"Use source Valid Until / timezone"}
                  name={"useSourceValidity"}
                  inputType={"checkbox"}
                  checked={!!values?.useSourceValidity}
                  onChange={(checked) => {
                    void setFieldValue("useSourceValidity", checked);
                    if (checked) {
                      void setFieldValue("validUntil", sourceRate?.validUntil || null);
                      void setFieldValue(
                        "validUntilTimezone",
                        sourceRate?.validUntilTimezone || DEFAULT_TIMEZONE
                      );
                    } else {
                      void setFieldValue("validUntil", null);
                      void setFieldValue("validUntilTimezone", null);
                    }
                  }}
                />
                <div className="text-xs text-gray-600">
                  <div>
                    Valid Until:{" "}
                    {sourceRate?.validUntil
                      ? formatCourierRateValidityDateTime(
                          sourceRate?.validUntil,
                          sourceRate?.validUntilTimezone
                        )
                      : "No expiry"}
                  </div>
                  <div>Timezone: {sourceRate?.validUntilTimezone || DEFAULT_TIMEZONE}</div>
                </div>
              </div>
            ) : (
              <div className="rounded-md border border-amber-200 bg-amber-50 p-3 flex flex-col gap-2">
                <div className="text-xs text-amber-700">
                  Source validity has expired. Clone can continue without expiry, or you can set a
                  new valid until date and timezone.
                </div>
                <MyInput
                  label={"Set new Valid Until / timezone"}
                  name={"setNewValidity"}
                  inputType={"checkbox"}
                  checked={!!values?.setNewValidity}
                  onChange={(checked) => {
                    void setFieldValue("setNewValidity", checked);
                    if (!checked) {
                      void setFieldValue("validUntil", null);
                      void setFieldValue("validUntilTimezone", null);
                    } else {
                      void setFieldValue("validUntilTimezone", DEFAULT_TIMEZONE);
                    }
                  }}
                />
              </div>
            )}
            {hasExpiredSourceValidity && values?.setNewValidity && (
              <>
                <MyInput
                  label={"Valid Until"}
                  name={"validUntil"}
                  inputType={"date"}
                  isRequired
                  showTime={{ format: "HH:mm" }}
                  minDate={moment().startOf("day").toISOString()}
                  placeholder={"Select valid until"}
                />
                <MyInput
                  label={"Validity Timezone"}
                  name={"validUntilTimezone"}
                  inputType={"select"}
                  isRequired
                  options={getSupportedTimezones().map((timezone) => ({
                    label: timezone,
                    value: timezone,
                  }))}
                  placeholder={"Select timezone"}
                />
              </>
            )}
            <MyFormSubmitButton />
          </Form>
        )}
      </Formik>
    </MyModal>
  );
};

export default CloneRateSlapModal;
