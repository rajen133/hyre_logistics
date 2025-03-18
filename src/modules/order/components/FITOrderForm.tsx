import React, { useEffect, useState } from "react";
import {
  ManageConsigneeDetails,
  ManageShipperDetails,
  PackageForm,
  PackageItemDetails,
  PickupDetailsForm,
} from "./Forms";
import { MyButton, MyInput } from "components";
import { getCountryOptions } from "utils";
import { AppIconType, IUserPackageOrderPayload } from "interfaces";
import { FieldArray, useFormikContext } from "formik";
import { OrderFormik } from "../helpers";
function FitOrderForm() {
  const { values, setFieldValue } =
    useFormikContext<IUserPackageOrderPayload>();
  const [editIndex, setEditIndex] = useState<number>();

  useEffect(() => {
    return () => {
      setFieldValue("validateTempPackageItem", false);
    };
  }, []);

  const onAddPackage = async () => {
    try {
      const newItem = values?.tempPackageItem;
      await setFieldValue("validateTempPackageItem", true);
      await OrderFormik.itemValidationSchema.validate(newItem, {
        abortEarly: false,
      });

      const updatedItems = [...values?.itemsVendor];

      if (typeof editIndex === "number") {
        updatedItems[editIndex] = newItem;
      } else {
        updatedItems.unshift(newItem);
      }
      await setFieldValue("itemsVendor", updatedItems);
      await setFieldValue("tempPackageItem", OrderFormik.itemsValues());
      await setFieldValue("validateTempPackageItem", false);
    } catch (err) {
    } finally {
    }
  };
  const onEditPackage = async (index: number) => {
    setEditIndex(index);
    const selectedItems = values?.itemsVendor?.find((e, key) => key == index);
    await setFieldValue("tempPackageItem", selectedItems);
  };
  return (
    <div
      className={
        "grid sm:grid-cols-2 grid-cols-1 sm:gap-10 gap-5 h-full overflow-y-scroll"
      }
    >
      <div className={"flex flex-col gap-5"}>
        <FieldArray
          name={"itemsVendor"}
          render={({ remove }) => (
            <div className={"flex flex-col gap-2"}>
              <span className={" text-gray-500"}>Packages</span>
              <div className={"flex overflow-y-scroll gap-2"}>
                {values?.itemsVendor?.map((e, key) => {
                  return (
                    <PackageItemDetails
                      onEditHandler={() => onEditPackage(key)}
                      details={e}
                      onDeleteHandler={() => {
                        remove(key);
                        setEditIndex(undefined);
                      }}
                      key={key}
                    />
                  );
                })}
              </div>
              <div className={"flex flex-col gap-5 border p-3 rounded-md"}>
                <PackageForm prefix={"tempPackageItem"} />
                <div>
                  <MyButton
                    block
                    color={"blue"}
                    onClick={() => onAddPackage()}
                    iconType={AppIconType.ADD}
                    name={"Add package"}
                  />
                </div>
              </div>
            </div>
          )}
        />
      </div>
      <div className={"flex flex-col gap-5"}>
        <div
          className={"grid grid-cols-2 items-start gap-5 border p-3 rounded-md"}
        >
          <MyInput
            name={"sourceCountry"}
            inputType={"select"}
            label={"Source country"}
            isRequired
            placeholder={"Select country"}
            options={getCountryOptions()}
          />{" "}
          <MyInput
            name={"destinationCountry"}
            inputType={"select"}
            label={"Destination country"}
            placeholder={"Select country"}
            isRequired
            options={getCountryOptions()}
          />
        </div>
        <div className={"border rounded-md"}>
          <PickupDetailsForm hideSelfDropField />
        </div>
        <div className={"flex flex-col gap-2"}>
          <span className={"text-sm"}>Consignee Details</span>
          <ManageConsigneeDetails />
        </div>{" "}
        <div className={"flex flex-col gap-2"}>
          <span className={"text-sm"}>Shipper Details</span>
          <ManageShipperDetails />
        </div>
        <MyButton name={"Next"} htmlType={"submit"} />
      </div>
    </div>
  );
}

export default FitOrderForm;
