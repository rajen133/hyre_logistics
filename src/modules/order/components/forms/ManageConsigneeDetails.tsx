import React, { useState } from "react";
import { useFormikContext } from "formik";

import { MyButton, MyModal } from "components";
import { AppIconType, IUserPackageOrderPayload } from "interfaces";
import { getAddressHandler, getIconsHandler, getPhoneWithCountryCode } from "utils";

import { ConsigneeValidationSchema } from "../../formikValues";
import { ConsigneeForm } from "./ConsigneeForm";

export function ManageConsigneeDetails() {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  const isFilled = values?.consignee?.name;
  const [isOpen, setOpen] = useState(false);
  const EditIcon = getIconsHandler(AppIconType.EDIT);
  const consigneeDetails = values?.consignee;

  const onSubmit = async () => {
    try {
      await ConsigneeValidationSchema.validate(
        { consignee: consigneeDetails },
        {
          abortEarly: false,
        }
      );
      setOpen(false);
    } catch {
      return;
    }
  };

  const filledReceiverDetails = values?.consignee?.name && values?.consignee?.phone;

  return (
    <>
      {isFilled ? (
        <div className={"flex flex-col bg-ash-100 p-2 rounded-md text-sm text-gray-500"}>
          <div className={"flex items-center justify-between"}>
            <span className={"text-black text-[16px]"}>{values?.consignee?.name}</span>
            <EditIcon className={"cursor-pointer "} onClick={() => setOpen(true)} />
          </div>
          <span>
            {getPhoneWithCountryCode(consigneeDetails?.phone, values?.destinationCountry)}
          </span>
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
          onClick={() => setOpen(true)}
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
