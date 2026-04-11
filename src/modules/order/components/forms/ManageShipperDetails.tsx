import React, { useRef, useState } from "react";
import { useFormikContext } from "formik";

import { MyButton, MyModal } from "components";
import { useHyreAnalytics } from "hooks";
import { AppIconType, IUserPackageOrderPayload } from "interfaces";
import { getIconsHandler, getPhoneWithCountryCode } from "utils";

import { ShipperValidationSchema } from "../../formikValues";
import { ShipperForm } from "./ShipperForm";

export function ManageShipperDetails() {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  const {
    trackFormSubmitted,
    trackFormValidationFailed,
    trackShipperFilled,
    trackShipperFilledStarted,
  } = useHyreAnalytics();
  const isFilled = values?.shipper?.name;
  const [isOpen, setOpen] = useState(false);
  const hasTrackedStartRef = useRef(false);
  const EditIcon = getIconsHandler(AppIconType.EDIT);
  const details = values?.shipper;

  const onSubmit = async () => {
    try {
      trackFormSubmitted({ formName: "shipper_details" });
      await ShipperValidationSchema.validate(
        { shipper: details },
        {
          abortEarly: false,
        }
      );
      trackShipperFilled({
        sourceCountry: values?.sourceCountry,
        destinationCountry: values?.destinationCountry,
      });
      setOpen(false);
    } catch {
      trackFormValidationFailed({ formName: "shipper_details", fieldCount: 1 });
      return;
    }
  };

  const openShipperModal = () => {
    if (!hasTrackedStartRef.current) {
      trackShipperFilledStarted({
        sourceCountry: values?.sourceCountry,
        destinationCountry: values?.destinationCountry,
      });
      hasTrackedStartRef.current = true;
    }
    setOpen(true);
  };

  return (
    <>
      {isFilled ? (
        <div className={"flex flex-col bg-ash-100 p-2 rounded-md text-sm text-gray-500"}>
          <div className={"flex items-center justify-between "}>
            <span className={"text-black text-[16px]"}>{details?.name}</span>
            <EditIcon className={"cursor-pointer text-sm"} onClick={openShipperModal} />
          </div>
          <span>{details?.email}</span>
          <span>{getPhoneWithCountryCode(details?.phone, values?.sourceCountry)}</span>
          <span>{details?.address}</span>
        </div>
      ) : (
        <MyButton
          onClick={openShipperModal}
          iconType={AppIconType.ADD}
          variant={"text"}
          color={"blue"}
          name={"Add sender details"}
        />
      )}
      {isOpen && (
        <MyModal title={"Sender Details"} onCancel={() => setOpen(false)}>
          <div className={"flex flex-col gap-4"}>
            <ShipperForm country={values?.sourceCountry} />
            <MyButton name={"Submit"} color={"default"} onClick={() => void onSubmit()} />
          </div>
        </MyModal>
      )}
    </>
  );
}
