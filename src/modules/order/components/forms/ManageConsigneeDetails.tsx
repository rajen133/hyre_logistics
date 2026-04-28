import React, { useRef, useState } from "react";
import { useFormikContext } from "formik";

import { MyButton, MyModal } from "components";
import { useHyreAnalytics } from "hooks";
import { AppIconType, IUserPackageOrderPayload } from "interfaces";
import { getAddressHandler, getIconsHandler, getPhoneWithCountryCode } from "utils";

import { ConsigneeValidationSchema } from "../../formikValues";
import { ConsigneeForm } from "./ConsigneeForm";

export function ManageConsigneeDetails() {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  const {
    trackConsigneeFilled,
    trackConsigneeFilledStarted,
    trackFormSubmitted,
    trackFormValidationFailed,
  } = useHyreAnalytics();
  const isFilled = values?.consignee?.name;
  const [isOpen, setOpen] = useState(false);
  const hasTrackedStartRef = useRef(false);
  const EditIcon = getIconsHandler(AppIconType.EDIT);
  const consigneeDetails = values?.consignee;

  const onSubmit = async () => {
    try {
      trackFormSubmitted({ formName: "consignee_details" });
      await ConsigneeValidationSchema.validate(
        { consignee: consigneeDetails },
        {
          abortEarly: false,
        }
      );
      trackConsigneeFilled({
        sourceCountry: values?.sourceCountry,
        destinationCountry: values?.destinationCountry,
      });
      setOpen(false);
    } catch {
      trackFormValidationFailed({ formName: "consignee_details", fieldCount: 1 });
      return;
    }
  };

  const filledReceiverDetails = ConsigneeValidationSchema.isValidSync(
    { consignee: consigneeDetails },
    { abortEarly: false }
  );

  const openConsigneeModal = () => {
    if (!hasTrackedStartRef.current) {
      trackConsigneeFilledStarted({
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
          <div className={"flex items-center justify-between"}>
            <span className={"text-black text-[16px]"}>{values?.consignee?.name}</span>
            <EditIcon className={"cursor-pointer "} onClick={openConsigneeModal} />
          </div>
          <span>
            {getPhoneWithCountryCode(consigneeDetails?.phone, values?.destinationCountry)}
          </span>
          {consigneeDetails?.email && <span>{consigneeDetails.email}</span>}
          {consigneeDetails?.secondaryPhone && (
            <span>
              {getPhoneWithCountryCode(
                consigneeDetails?.secondaryPhone,
                values?.destinationCountry
              )}
            </span>
          )}
          {getAddressHandler(consigneeDetails?.address) && (
            <span>{getAddressHandler(consigneeDetails?.address)}</span>
          )}
        </div>
      ) : (
        <MyButton
          onClick={openConsigneeModal}
          iconType={AppIconType.ADD}
          variant={"text"}
          color={"blue"}
          name={"Add receiver details"}
        />
      )}
      {isOpen && (
        <MyModal title={"Receiver Details"} onCancel={() => setOpen(false)}>
          <div className={"flex flex-col gap-4"}>
            <ConsigneeForm country={values?.destinationCountry} />
            <MyButton
              disabled={!filledReceiverDetails}
              name={"Submit"}
              onClick={() => void onSubmit()}
            />
          </div>
        </MyModal>
      )}
    </>
  );
}
