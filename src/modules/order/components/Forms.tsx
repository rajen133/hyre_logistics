import React, { useContext, useState } from "react";
import { MyButton, MyInput, MyModal } from "components";
import { FieldArray, useFormikContext } from "formik";
import { AppIconType, IOrderItems, IUserPackageOrderPayload } from "interfaces";
import { getCommodityOptions, getIconsHandler } from "utils";
import { OrderFormik } from "../helpers";
import { OptionContext } from "context";

export function PickupDetailsForm({
  hideSelfDropField,
}: {
  hideSelfDropField?: boolean;
}) {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  return (
    <div className={"flex flex-col"}>
      {!hideSelfDropField && (
        <div className={" p-4 flex items-center justify-between border-b"}>
          <MyInput
            label={"Self drop-off at courier"}
            inputType={"checkbox"}
            name={`isSelfDrop`}
          />
        </div>
      )}
      <div className={"flex flex-col w-full p-4 gap-4"}>
        {!values?.isSelfDrop && (
          <MyInput
            minDate={new Date().toDateString()}
            name={`pickupTimeSlot`}
            inputType={"date"}
            isRequired
            label={"Pickup time slot"}
          />
        )}
        <MyInput
          name={"specialInstructionByCustomer"}
          inputType={"text-area"}
          placeholder={"Enter instruction"}
          label={"Instruction"}
          isRequired
        />
      </div>
    </div>
  );
}

export function ConsigneeForm() {
  return (
    <div className={"flex flex-col gap-4"}>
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
          placeholder={"Enter phone"}
          label={"Phone"}
        />
        <MyInput
          name={`consignee.secondaryPhone`}
          placeholder={"Enter secondary phone"}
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
            isRequired
          />{" "}
          <MyInput
            name={`consignee.address.city`}
            placeholder={"Enter city"}
            label={"City"}
            isRequired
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
            isRequired
          />
        </div>
      </div>
    </div>
  );
}

export function ShipperForm() {
  return (
    <div className={" flex flex-col gap-4"}>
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
        placeholder={"Enter phone"}
        label={"Contact"}
      />
      <MyInput
        name={`shipper.address`}
        isRequired
        placeholder={"Enter address"}
        label={"Address"}
      />
      <MyInput
        name={`shipper.landmark`}
        placeholder={"Enter landmark"}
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

export function PackageForm({ prefix }: { prefix?: string }) {
  const {
    options: { commodity },
  } = useContext(OptionContext);
  return (
    <div className={"flex flex-col gap-5 "}>
      <MyInput
        name={`${prefix}.description`}
        isRequired
        placeholder={"Enter title"}
        label={"Title"}
      />{" "}
      <MyInput
        name={`${prefix}.commodity`}
        inputType={"select"}
        options={getCommodityOptions(commodity)}
        placeholder={"Select commodity"}
        label={"Commodities type"}
        isRequired
      />
      <div className={"grid grid-cols-2 items-start gap-5 "}>
        <MyInput
          name={`${prefix}.weight`}
          isRequired
          inputType={"number"}
          placeholder={"Eg: 1"}
          label={"Approx. weight (kg.)"}
        />{" "}
        <MyInput
          name={`${prefix}.quantityInBox`}
          isRequired
          inputType={"number"}
          placeholder={"Eg: 1"}
          label={"No. of items"}
        />
      </div>
      <div className={"grid grid-cols-3 items-start gap-5 "}>
        <MyInput
          inputType={"number"}
          name={`${prefix}.length`}
          isRequired
          placeholder={"eg: 10cm"}
          label={"Length (cm)"}
        />{" "}
        <MyInput
          inputType={"number"}
          name={`${prefix}.breadth`}
          isRequired
          placeholder={"eg: 10cm"}
          label={"Breadth (cm)"}
        />{" "}
        <MyInput
          inputType={"number"}
          name={`${prefix}.height`}
          isRequired
          placeholder={"eg: 10cm"}
          label={"Height (cm)"}
        />
      </div>
      <MyInput
        name={`${prefix}.isHandleWithCare`}
        isRequired
        inputType={"checkbox"}
        label={"Handle with care"}
      />
    </div>
  );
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
                onClick={() => push(OrderFormik.itemsValues())}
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

  const onSubmit = async () => {
    try {
      await OrderFormik.consigneeValidationSchema.validate(
        { consignee: consigneeDetails },
        {
          abortEarly: false,
        },
      );
      setOpen(false);
    } catch (err) {}
  };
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
          <div className={"flex flex-col gap-4"}>
            <ConsigneeForm />
            <MyButton name={"Submit"} color={"blue"} onClick={onSubmit} />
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
  const onSubmit = async () => {
    try {
      await OrderFormik.shipperValidationSchema.validate(
        { shipper: details },
        {
          abortEarly: false,
        },
      );
      setOpen(false);
    } catch (err) {}
  };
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
          name={"Add shipper details"}
        />
      )}
      {isOpen && (
        <MyModal title={"Shipper Details"} onCancel={() => setOpen(false)}>
          <div className={"flex flex-col gap-4"}>
            <ShipperForm />
            <MyButton name={"Submit"} color={"blue"} onClick={onSubmit} />
          </div>
        </MyModal>
      )}
    </>
  );
}

export const PackageItemDetails = ({
  details,
  onEditHandler,
  onDeleteHandler,
}: {
  details: IOrderItems;
  onEditHandler?: any;
  onDeleteHandler?: any;
}) => {
  return (
    <div
      className={`flex flex-col gap-1 bg-bgSecondary rounded-md min-w-[250px] p-4 `}
    >
      <div className={"flex items-center justify-between"}>
        <span className={"text-[1rem]"}>{details?.description}</span>
        <div className={"flex items-center gap-2 text-sm"}>
          {typeof onEditHandler === "function" && (
            <span
              className={"text-blue-500 cursor-pointer"}
              onClick={() => {
                onEditHandler();
              }}
            >
              Edit
            </span>
          )}
          {typeof onDeleteHandler === "function" && (
            <span
              className={"text-red-500 cursor-pointer"}
              onClick={() => onDeleteHandler()}
            >
              Remove
            </span>
          )}
        </div>
      </div>
      <div
        className={
          "flex items-center justify-between text-gray-500 text-sm gap-5"
        }
      >
        <span>
          approx. volume{" "}
          {details?.length * details?.breadth * details?.height || 0} cm
          <sup>3</sup>
        </span>
        <span>approx. weight {details?.weight}kg.</span>
      </div>
    </div>
  );
};
