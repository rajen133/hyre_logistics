import React, { useContext } from "react";
import { MyButton, MyInput, MyModal } from "components";
import { getCommodityOptions } from "utils";
import { OptionContext } from "context";
import { OrderFormik } from "../helpers";
import { AppIconType, IOrder } from "interfaces";
import { FieldArray, Form, Formik } from "formik";
import { OrderContext } from "../context";

function EditBulkPackageModal({
  onClose,
  details,
}: {
  details: IOrder;
  onClose: any;
}) {
  const {
    options: { commodity },
  } = useContext(OptionContext);
  const { editHandler, getDetailsHandler } = useContext(OrderContext);
  const onEditHandler = async (values: any) => {
    await editHandler(values, {
      onSuccess: async () => {
        await getDetailsHandler(details?._id);
        onClose();
      },
    });
  };
  // TODO: implement validation, collapsable items, and use items overall app.
  return (
    <MyModal title={"Verify Package"} onCancel={(e) => onClose()}>
      <Formik
        initialValues={{
          _id: details?._id,
          consignee: {
            profile: details?.consignee?._id,
          },
          shipper: {
            phone: details?.shipper?.phone,
            name: details?.shipper?.name,
            address: details?.shipper?.address,
          },
          itemsVendor: details?.itemsVendor?.map((e) => {
            return OrderFormik.orderItemsValues(e);
          }),
        }}
        onSubmit={onEditHandler}
      >
        {({ values }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              <FieldArray
                name={"itemsVendor"}
                render={({ push, remove }) => {
                  return (
                    <div className={"flex flex-col gap-2"}>
                      {values?.itemsVendor?.map((e, key) => {
                        return (
                          <div
                            className={"flex flex-col gap-2 border-b pb-2"}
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
                            <div
                              className={"grid grid-cols-3 items-start gap-5 "}
                            >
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
              <MyButton block name={"Confirm"} htmlType={"submit"} />
            </Form>
          );
        }}
      </Formik>
    </MyModal>
  );
}

export default EditBulkPackageModal;
