import React, { useContext } from "react";
import {
  MyButton,
  MySelectField,
  MyTextAreaInput,
  MyTextField,
  TableComponent,
} from "components";
import { OptionContext } from "context";
import {
  commaSeparator,
  decodeInventoryProductOptionsHandler,
  decodeInventoryVendorOptionsHandler,
} from "utils";
import { FieldArray, useFormikContext } from "formik";
import {
  IconTypeEnum,
  PurchaseOrderInterface,
  PurchaseOrderProductInterface,
} from "interfaces";
import { PurchaseOrderFormik } from "../helpers";

function EditPurchaseOrderForm() {
  const {
    options: { inventoryProductOptions, inventoryVendorOptions },
    optionObjects: { inventoryProductOptionsObject },
  } = useContext(OptionContext);
  const { values } = useFormikContext<PurchaseOrderInterface>();
  return (
    <div className={"flex flex-col gap-5"}>
      <div className={"grid grid-cols-3 gap-5"}>
        <MySelectField
          isRequired
          name={"vendor_id"}
          label={"Vendor"}
          option={{
            selectOptions: decodeInventoryVendorOptionsHandler(
              inventoryVendorOptions,
            ),
          }}
        />
      </div>

      <FieldArray
        name={"purchase_order"}
        render={({ insert, remove }) => {
          return (
            <TableComponent
              column={[
                {
                  title: "S.N.",
                  render(renderData, index) {
                    return <span>{index + 1}.</span>;
                  },
                },
                {
                  title: "Product",
                  render(renderData: PurchaseOrderProductInterface, index) {
                    const remainingProduct = (() => {
                      return inventoryProductOptions?.filter((e) => {
                        if (renderData?.product_id === e?.id) {
                          return true;
                        }
                        return !values?.purchase_order?.some(
                          (_e) => e?.id == _e?.product_id,
                        );
                      });
                    })();
                    return (
                      <div key={index}>
                        <MySelectField
                          option={{
                            selectOptions:
                              decodeInventoryProductOptionsHandler(
                                remainingProduct,
                              ),
                          }}
                          name={`purchase_order.${index}.product_id`}
                        />
                      </div>
                    );
                  },
                },
                {
                  title: "Quantity",
                  render(renderData: PurchaseOrderProductInterface, index) {
                    return (
                      <div className={"w-[150px]"} key={index}>
                        <MyTextField
                          type={"number"}
                          placeholder={"eg: 1"}
                          name={`purchase_order.${index}.quantity`}
                        />
                      </div>
                    );
                  },
                },
                {
                  title: "Price/unit",
                  render(renderData: PurchaseOrderProductInterface, index) {
                    return (
                      <div className={"flex items-center gap-2"}>
                        <div className={"w-[100px]"}>
                          <MyTextField
                            type={"number"}
                            placeholder={"eg: 1"}
                            name={`purchase_order.${index}.price_per_unit`}
                          />
                        </div>

                        <span>
                          /
                          {
                            inventoryProductOptionsObject?.[
                              renderData?.product_id
                            ]?.unit
                          }
                        </span>
                      </div>
                    );
                  },
                },
                {
                  title: "Total",
                  render(renderData: PurchaseOrderProductInterface) {
                    return (
                      <div>
                        Rs.{" "}
                        {commaSeparator(
                          renderData?.price_per_unit * renderData?.quantity,
                        ) || 0}
                      </div>
                    );
                  },
                },
                {
                  title: "",
                  render(renderData: PurchaseOrderProductInterface, index) {
                    return (
                      <div className={"flex items-center gap-2"}>
                        <MyButton
                          onClick={() => {
                            insert(
                              index + 1,
                              PurchaseOrderFormik.productValues({}),
                            );
                          }}
                          isOutline
                          iconType={IconTypeEnum.ADD}
                        />
                        {index !== 0 && (
                          <MyButton
                            colorType={"danger"}
                            onClick={() => {
                              remove(index);
                            }}
                            isOutline
                            iconType={IconTypeEnum.DELETE}
                          />
                        )}
                      </div>
                    );
                  },
                },
              ]}
              dataSource={values?.purchase_order}
              footer={[
                {
                  column_index: 2,
                  render() {
                    return <span>Total</span>;
                  },
                },
                {
                  column_index: 5,
                  render(renderData: PurchaseOrderProductInterface[]) {
                    const total = renderData?.reduce(
                      (previousValue, currentValue) => {
                        return (
                          previousValue +
                          (currentValue?.price_per_unit *
                            currentValue?.quantity || 0)
                        );
                      },
                      0,
                    );
                    return <span>Rs. {commaSeparator(total)}</span>;
                  },
                },
              ]}
            />
          );
        }}
      />
      <div className={"grid grid-cols-3 gap-5"}>
        <MyTextAreaInput
          name={"description"}
          label={"Comments or special instruction"}
        />
      </div>
    </div>
  );
}

export default EditPurchaseOrderForm;
