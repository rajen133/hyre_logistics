import React, { useContext } from "react";
import { MyButton, MyInput, MyModal } from "components";
import { getCommodityOptions } from "utils";
import { OptionContext } from "context";
import { OrderFormik } from "../helpers";
import { IUserPackageOrderPayload } from "interfaces";
import { useFormikContext } from "formik";

function EditPackageModal({
  onClose,
  selectedIndex,
}: {
  onClose: any;
  selectedIndex: number;
}) {
  const {
    options: { commodity },
  } = useContext(OptionContext);
  const { values, setFieldError, setFieldTouched } =
    useFormikContext<IUserPackageOrderPayload>();
  const onEditHandler = async () => {
    try {
      await OrderFormik.customerItemValidationSchema.validate(
        values?.itemsCustomer?.[selectedIndex],
        {
          abortEarly: false,
        },
      );
      onClose();
    } catch (err) {
      err.inner.forEach((e: any) => {
        const fieldPathMap = {
          description: `itemsCustomer.${selectedIndex}.description`,
          commodity: `itemsCustomer.${selectedIndex}.commodity`,
          length: `itemsCustomer.${selectedIndex}.length`,
          breadth: `itemsCustomer.${selectedIndex}.breadth`,
          height: `itemsCustomer.${selectedIndex}.height`,
          weight: `itemsCustomer.${selectedIndex}.weight`,
        };

        // Check if the error path is in the map, otherwise handle `rateSlab`
        const fieldPath = fieldPathMap[e?.path];

        if (fieldPath) {
          setFieldError(fieldPath, e?.message);
          setFieldTouched(fieldPath, true);
        } else {
          console.warn("Error on courier rate form", e?.path, e?.message);
        }
      });
    }
  };
  return (
    <MyModal title={"Add Package"} onCancel={(e) => onClose()}>
      <div className={"flex flex-col gap-2"}>
        <MyInput
          name={`itemsCustomer.${selectedIndex}.description`}
          isRequired
          placeholder={"Enter title"}
          label={"Title"}
        />{" "}
        <MyInput
          name={`itemsCustomer.${selectedIndex}.commodity`}
          isRequired
          inputType={"select"}
          options={getCommodityOptions(commodity)}
          placeholder={"Select commodity"}
          label={"Commodities type"}
        />
        <div className={"grid grid-cols-3 items-start gap-5 "}>
          <MyInput
            inputType={"number"}
            name={`itemsCustomer.${selectedIndex}.length`}
            isRequired
            placeholder={"eg: 10cm"}
            label={"Length (cm)"}
          />{" "}
          <MyInput
            inputType={"number"}
            name={`itemsCustomer.${selectedIndex}.breadth`}
            isRequired
            placeholder={"eg: 10cm"}
            label={"Breadth (cm)"}
          />{" "}
          <MyInput
            inputType={"number"}
            name={`itemsCustomer.${selectedIndex}.height`}
            isRequired
            placeholder={"eg: 10cm"}
            label={"Height (cm)"}
          />
        </div>
        <MyInput
          name={`itemsCustomer.${selectedIndex}.weight`}
          isRequired
          inputType={"number"}
          placeholder={"Eg: 1"}
          label={"Weight (kg.)"}
        />
        <MyButton name={"Save"} onClick={() => onEditHandler()} />
      </div>
    </MyModal>
  );
}

export default EditPackageModal;
