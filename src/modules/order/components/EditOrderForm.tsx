import { useEffect, useMemo } from "react";
import { useFormikContext } from "formik";
import { MyInput } from "components";
import { useApiManager } from "hooks";
import { capitalizeFirstLetter, getDeliveryTypeOptions } from "utils";
import { IOrder } from "interfaces";

const EditOrderForm = ({
  onlyCountry,
  hideLabel,
  isFIT,
}: {
  onlyCountry?: boolean;
  hideLabel?: boolean;
  isFIT?: boolean;
}) => {
  const { values, setFieldValue } = useFormikContext<IOrder>();

  const {
    courierCountry,
    getCourierCountryHandler,
    getDeliveryTypeHandler,
    deliveryTypes,
    carriers,
    getCarriersHandler,
  } = useApiManager();
  const shouldShowDeliveryType = !onlyCountry;

  const SourceCountry = useMemo(() => {
    return Object.keys(courierCountry || {});
  }, [courierCountry]);

  const DestinationCountry = useMemo(() => {
    return courierCountry?.[values?.sourceCountry] || [];
  }, [courierCountry, values?.sourceCountry]);

  useEffect(() => {
    if (values?.sourceCountry) return;
    setFieldValue("sourceCountry", SourceCountry?.[0] || "");
  }, [SourceCountry]);

  useEffect(() => {
    if (!values?.sourceCountry) return;
    if (values?.destinationCountry) return;
    setFieldValue("destinationCountry", DestinationCountry?.[0] || "");
  }, [DestinationCountry, values?.sourceCountry]);

  useEffect(() => {
    getCourierCountryHandler();
    getCarriersHandler();
  }, []);

  useEffect(() => {
    if (!shouldShowDeliveryType) return;
    if (!(values?.sourceCountry && values?.destinationCountry)) return;
    void getDeliveryTypeHandler(values.sourceCountry, values.destinationCountry, { isFIT });
  }, [isFIT, shouldShowDeliveryType, values?.sourceCountry, values?.destinationCountry]);

  return (
    <div className="bg-white p-4 flex flex-col gap-4 rounded-3xl">
      <span className="text-base font-semibold">Order Details</span>

      <div className="grid grid-cols-3 gap-4">
        <MyInput inputSize="middle" inputType="date" label="Booked Date" name="bookedDate" />

        <MyInput
          inputSize="middle"
          inputType="text"
          placeholder="Enter tracking id"
          label="Tracking ID"
          name="trackingID"
        />

        <MyInput
          inputSize="middle"
          inputType="text"
          label="Forwarding No."
          placeholder="Enter forwarding no."
          name="forwardingNumber"
        />
        <MyInput
          inputSize={"middle"}
          inputType={"text"}
          label={"Forwarding Link"}
          placeholder={"Enter forwarding link"}
          name={"forwardingLink"}
        />

        <MyInput
          inputSize="middle"
          inputType="text"
          label="Service Provider"
          placeholder="Enter service provider"
          name="serviceProvider"
        />

        <MyInput
          inputSize="large"
          inputType="select"
          label="Carrier"
          name="carrier"
          placeholder="Select or type carrier"
          options={carriers?.docs?.map((c) => ({ value: c.name, label: c.name }))}
        />

        <MyInput
          allowClear={false}
          name={"sourceCountry"}
          inputType={"select"}
          inputSize={onlyCountry ? "large" : "middle"}
          label={!hideLabel && "Source country"}
          isRequired
          onChange={async () => {
            await setFieldValue("destinationCountry", "");
          }}
          placeholder={"Source country"}
          options={SourceCountry?.map((e) => ({
            value: e,
            label: capitalizeFirstLetter(e),
          }))}
        />
        <MyInput
          allowClear={false}
          inputSize={onlyCountry ? "large" : "middle"}
          name={"destinationCountry"}
          label={!hideLabel && "Destination country"}
          inputType={"select"}
          placeholder={"Destination country"}
          isRequired
          options={DestinationCountry?.map((e) => ({
            value: e,
            label: capitalizeFirstLetter(e),
          }))}
        />
        {shouldShowDeliveryType && (
          <MyInput
            inputSize={"middle"}
            label={!hideLabel && "Delivery type"}
            name={"deliveryType"}
            inputType={"select"}
            placeholder={"Delivery type"}
            options={getDeliveryTypeOptions(deliveryTypes?.docs)}
          />
        )}

        <div className="pt-8">
          <MyInput inputType="checkbox" label="Is DOX?" name="isDox" />
        </div>
      </div>
    </div>
  );
};
export default EditOrderForm;
