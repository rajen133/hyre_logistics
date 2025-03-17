import React, { useEffect, useState } from "react";
import { MyButton } from "components";
import { FieldArray, useFormikContext } from "formik";
import { AppIconType, IUserPackageOrderPayload } from "interfaces";
import {
  CourierPackageAndBillingDetails,
  EditPackageModal,
  PackageForm,
  PackageItemDetails,
} from "../components";
import { OrderFormik, StepEnum } from "../helpers";

interface IProps {
  nextStepHandler?: (index: StepEnum) => any;
}
function PackageDetailsTab({ nextStepHandler }: IProps) {
  const { values, setFieldValue, errors } =
    useFormikContext<IUserPackageOrderPayload>();
  const [addPackageModal, setAddPackageModal] = useState<number>();
  const [editIndex, setEditIndex] = useState<number>();
  console.log(errors);

  useEffect(() => {
    return () => {
      setFieldValue("validateTempPackageItem", false);
    };
  }, []);

  const onSubmit = async () => {
    nextStepHandler(StepEnum.CHECKOUT);
  };
  const onAddPackage = async () => {
    try {
      const newItem = values?.tempPackageItem;
      await setFieldValue("validateTempPackageItem", true);
      await OrderFormik.itemValidationSchema.validate(newItem, {
        abortEarly: false,
      });

      const updatedItems = [...values?.itemsCustomer];

      if (typeof editIndex === "number") {
        updatedItems[editIndex] = newItem;
      } else {
        updatedItems.unshift(newItem);
      }
      await setFieldValue("itemsCustomer", updatedItems);
      await setFieldValue("tempPackageItem", OrderFormik.itemsValues());
      await setFieldValue("validateTempPackageItem", false);
    } catch (err) {
    } finally {
    }
  };
  const onEditPackage = async (index: number) => {
    setEditIndex(index);
    const selectedItems = values?.itemsCustomer?.find((e, key) => key == index);
    await setFieldValue("tempPackageItem", selectedItems);
  };
  return (
    <div className={"flex flex-col gap-5"}>
      <CourierPackageAndBillingDetails
        nextStepHandler={nextStepHandler}
        showCourierDetails
      />
      <FieldArray
        name={"itemsCustomer"}
        render={({ remove }) => (
          <div className={"flex flex-col gap-2"}>
            <span className={" text-gray-500"}>Packages</span>
            <div className={"flex overflow-y-scroll gap-2"}>
              {values?.itemsCustomer?.map((e, key) => {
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
            {typeof addPackageModal === "number" && (
              <EditPackageModal
                selectedIndex={addPackageModal}
                onClose={() => setAddPackageModal(undefined)}
              />
            )}
          </div>
        )}
      />
      <MyButton
        name={"Proceed to request"}
        disabled={values?.itemsCustomer?.length < 1}
        onClick={onSubmit}
      />
    </div>
  );
}

export default PackageDetailsTab;
