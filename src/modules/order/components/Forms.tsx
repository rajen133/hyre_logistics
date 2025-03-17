import React, { useContext, useState } from "react";
import { MyButton, MyInput, MyModal } from "components";
import { FieldArray, useFormikContext } from "formik";
import { AppIconType, IUserPackageOrderPayload } from "interfaces";
import { getCommodityOptions, getIconsHandler } from "utils";
import { OrderFormik } from "../helpers";
import { OptionContext } from "context";

export function PickupDetailsForm() {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  return (
    <div className={"flex flex-col"}>
      <div className={" p-4 flex items-center justify-between border-b"}>
        <MyInput
          label={"Self drop-off at courier"}
          inputType={"checkbox"}
          name={`isSelfDrop`}
        />
      </div>
      <div className={"flex flex-col w-full p-4 gap-4"}>
        {!values?.isSelfDrop && (
          <MyInput
            name={`pickupTimeSlot`}
            inputType={"date"}
            showTime
            isRequired
            label={"Pickup time slot"}
          />
        )}
        <MyInput
          name={"specialInstructionByCustomer"}
          inputType={"text-area"}
          placeholder={"Enter instruction"}
          label={"Instruction"}
        />
      </div>
    </div>
  );
}

export function ConsigneeForm() {
  return (
    <div className={"bg-white rounded-md flex flex-col gap-4  p-4"}>
      <MyInput
        name={`consignee.name`}
        isRequired
        placeholder={"eg: John Doe"}
        label={"Name"}
      />
      <MyInput
        name={`consignee.email`}
        placeholder={"eg: john@gmail.com"}
        label={"Email"}
      />
      <div className={"grid grid-cols-2 items-start gap-4"}>
        <MyInput
          name={`consignee.phone`}
          isRequired
          placeholder={"eg: 9844502265"} // TODO: update phone number
          label={"Phone"}
        />
        <MyInput
          name={`consignee.secondaryPhone`}
          placeholder={"eg: 9844502265"} // TODO: update phone number
          label={"Secondary phone"}
        />
      </div>

      <div className={"flex flex-col gap-2"}>
        <span className={"font-medium"}>Address</span>
        <div className={"grid grid-cols-2 gap-4 items-start"}>
          <MyInput
            name={`consignee.address.street`}
            placeholder={"Enter street"}
            label={"Street"}
          />{" "}
          <MyInput
            name={`consignee.address.city`}
            placeholder={"Enter city"}
            label={"City"}
          />{" "}
          <MyInput
            name={`consignee.address.county`}
            placeholder={"Enter county"}
            label={"County"}
          />{" "}
          <MyInput
            name={`consignee.address.postalCode`}
            placeholder={"Enter postal code"}
            label={"Postal code"}
          />
        </div>
      </div>
    </div>
  );
}

export function ShipperForm() {
  return (
    <div className={"bg-white rounded-md flex flex-col gap-4  p-4"}>
      <MyInput
        name={`shipper.name`}
        isRequired
        placeholder={"eg: John Doe"}
        label={"Name"}
      />{" "}
      <MyInput
        name={`shipper.email`}
        placeholder={"eg: shipper@gmail.com"}
        label={"Email"}
      />
      <MyInput
        name={`shipper.phone`}
        isRequired
        placeholder={"eg: 9844502265"} // TODO: update phone number
        label={"Contact"}
      />
      <MyInput
        name={`shipper.address`}
        isRequired
        placeholder={"eg: Jadibutti, Kathmandu"}
        label={"Address"}
      />
      <MyInput
        name={`shipper.landmark`}
        placeholder={"eg: Near Fut sal ground"}
        label={"Landmark"}
      />
    </div>
  );
}

export function PickupAgentForm() {
  return (
    <>
      <MyInput
        name={"name"}
        isRequired
        label={"Name"}
        placeholder={"Enter name"}
      />
      <MyInput name={"email"} label={"Email"} placeholder={"Enter email"} />
      <MyInput
        name={"phone"}
        isRequired
        label={"Phone"}
        placeholder={"Enter phone"}
      />
      <MyInput
        name={"remarks"}
        label={"Remarks"}
        inputType={"text-area"}
        placeholder={"Enter remarks"}
      />
    </>
  );
}

export function PackageForm() {
  return <div></div>;
}
export function PackageBulkForm() {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  const {
    options: { commodity },
  } = useContext(OptionContext);
  return (
    <FieldArray
      name={"itemsVendor"}
      render={({ push, remove }) => {
        return (
          <div className={"flex flex-col gap-2"}>
            {values?.itemsVendor?.map((e, key) => {
              return (
                <div
                  className={"flex flex-col gap-2 border p-2 rounded-md"}
                  key={key}
                >
                  <MyInput
                    name={`itemsVendor.${key}.description`}
                    isRequired
                    placeholder={"Enter title"}
                    label={"Title"}
                  />{" "}
                  <MyInput
                    name={`itemsVendor.${key}.commodity`}
                    isRequired
                    inputType={"select"}
                    options={getCommodityOptions(commodity)}
                    placeholder={"Select commodity"}
                    label={"Commodities type"}
                  />
                  <div className={"grid grid-cols-3 items-start gap-5 "}>
                    <MyInput
                      inputType={"number"}
                      name={`itemsVendor.${key}.length`}
                      isRequired
                      placeholder={"eg: 10cm"}
                      label={"Length (cm)"}
                    />{" "}
                    <MyInput
                      inputType={"number"}
                      name={`itemsVendor.${key}.breadth`}
                      isRequired
                      placeholder={"eg: 10cm"}
                      label={"Breadth (cm)"}
                    />{" "}
                    <MyInput
                      inputType={"number"}
                      name={`itemsVendor.${key}.height`}
                      isRequired
                      placeholder={"eg: 10cm"}
                      label={"Height (cm)"}
                    />
                  </div>
                  <MyInput
                    name={`itemsVendor.${key}.weight`}
                    isRequired
                    inputType={"number"}
                    placeholder={"Eg: 1"}
                    label={"Weight (kg.)"}
                  />
                  <div className={"flex w-full justify-end"}>
                    <MyButton
                      variant={"outlined"}
                      color={"red"}
                      size={"middle"}
                      name={"Remove"}
                      iconType={AppIconType.DELETE}
                      onClick={() => remove(key)}
                    />
                  </div>
                </div>
              );
            })}
            <div>
              <MyButton
                color={"blue"}
                variant={"outlined"}
                size={"middle"}
                name={"Add"}
                iconType={AppIconType.ADD}
                onClick={() => push(OrderFormik.orderItemsValues())}
              />{" "}
            </div>
          </div>
        );
      }}
    />
  );
}

export function ManageConsigneeDetails() {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  const isFilled = values?.consignee?.name;
  const [isOpen, setOpen] = useState(false);
  const EditIcon = getIconsHandler(AppIconType.EDIT);
  const consigneeDetails = values?.consignee;
  return (
    <>
      {isFilled ? (
        <div
          className={
            "flex flex-col bg-bgSecondary p-2 rounded-md text-sm text-gray-500"
          }
        >
          <div className={"flex items-center justify-between "}>
            <span className={"text-black text-[16px]"}>
              {values?.consignee?.name}
            </span>
            <EditIcon
              className={"cursor-pointer "}
              onClick={() => setOpen(true)}
            />
          </div>
          <span>{consigneeDetails?.email}</span>
          <span>
            {consigneeDetails?.phone} {consigneeDetails?.secondaryPhone}
          </span>
          <span>
            {consigneeDetails?.address?.street},{" "}
            {consigneeDetails?.address?.city},{" "}
            {consigneeDetails?.address?.county},{" "}
            {consigneeDetails?.address?.postalCode}
          </span>
        </div>
      ) : (
        <MyButton
          onClick={() => setOpen(true)}
          iconType={AppIconType.ADD}
          variant={"text"}
          color={"blue"}
          name={"Add consignee details"}
        />
      )}
      {isOpen && (
        <MyModal title={"Consignee Details"} onCancel={() => setOpen(false)}>
          <div className={"flex flex-col gap-2"}>
            <ConsigneeForm />
            <MyButton
              name={"Submit"}
              color={"blue"}
              onClick={() => setOpen(false)}
            />
          </div>
        </MyModal>
      )}
    </>
  );
}
export function ManageShipperDetails() {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  const isFilled = values?.shipper?.name;
  const [isOpen, setOpen] = useState(false);
  const EditIcon = getIconsHandler(AppIconType.EDIT);
  const details = values?.shipper;
  return (
    <>
      {isFilled ? (
        <div
          className={
            "flex flex-col bg-bgSecondary p-2 rounded-md text-sm text-gray-500"
          }
        >
          <div className={"flex items-center justify-between "}>
            <span className={"text-black text-[16px]"}>{details?.name}</span>
            <EditIcon
              className={"cursor-pointer text-sm"}
              onClick={() => setOpen(true)}
            />
          </div>
          <span>{details?.email}</span>
          <span>{details?.phone}</span>
          <span>{details?.address}</span>
        </div>
      ) : (
        <MyButton
          onClick={() => setOpen(true)}
          iconType={AppIconType.ADD}
          variant={"text"}
          color={"blue"}
          name={"Add consignee details"}
        />
      )}
      {isOpen && (
        <MyModal title={"Shipper Details"} onCancel={() => setOpen(false)}>
          <div className={"flex flex-col gap-2"}>
            <ShipperForm />
            <MyButton
              name={"Submit"}
              color={"blue"}
              onClick={() => setOpen(false)}
            />
          </div>
        </MyModal>
      )}
    </>
  );
}
