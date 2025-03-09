import React, { useContext } from "react";
import { MyButton, MyInput, MyModal } from "components";
import { getCommodityOptions } from "utils";
import { OptionContext } from "context";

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
  const onEditHandler = () => {
    //   todo: validate package value.
    onClose();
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
          placeholder={"Select weight"}
          label={"Weight"}
        />
        <MyButton name={"Submit"} onClick={() => onEditHandler()} />
      </div>
    </MyModal>
  );
}

export default EditPackageModal;
