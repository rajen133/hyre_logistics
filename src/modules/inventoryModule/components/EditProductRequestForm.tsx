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
  decodeUserOptionsHandler,
} from "utils";
import { useAuthorizationHook } from "hooks";
import {
  IconTypeEnum,
  ProductRequestInterface,
  PurchaseOrderProductInterface,
  RoleTypeEnum,
} from "interfaces";
import { FieldArray, useFormikContext } from "formik";
import { ProductRequestFormik, PurchaseOrderFormik } from "../helpers";

function EditProductRequestForm() {
  const {
    options: { inventoryProductOptions, usersOptions },
    optionObjects: { inventoryProductOptionsObject },
  } = useContext(OptionContext);
  const { checkRoleType } = useAuthorizationHook();
  const isAdmin = checkRoleType([RoleTypeEnum.ADMIN]);
  const { values } = useFormikContext<ProductRequestInterface>();
  return (
    <div className={"flex flex-col gap-5"}>
      <div className={"grid grid-cols-3 gap-5"}>
        {isAdmin && (
          <MySelectField
            option={{
              selectOptions: decodeUserOptionsHandler(usersOptions),
            }}
            isRequired
            name={"user_id"}
            label={"User"}
          />
        )}
      </div>

      <FieldArray
        name={"products"}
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
                        return !values?.products?.some(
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
                          name={`products.${index}.product_id`}
                        />
                      </div>
                    );
                  },
                },
                {
                  title: "Stocked Quantity",
                  render(renderData: PurchaseOrderProductInterface, index) {
                    const selectedProduct =
                      inventoryProductOptionsObject?.[renderData?.product_id];
                    return <div>{selectedProduct?.stocked_qty}</div>;
                  },
                },
                {
                  title: "Price/unit",
                  render(renderData: PurchaseOrderProductInterface, index) {
                    const selectedProduct =
                      inventoryProductOptionsObject?.[renderData?.product_id];
                    return (
                      <div>
                        {selectedProduct?.price}
                        {selectedProduct && "/"}
                        {selectedProduct?.unit}
                      </div>
                    );
                  },
                },
                {
                  title: "Request Quantity",
                  render(renderData: PurchaseOrderProductInterface, index) {
                    const selectedProduct =
                      inventoryProductOptionsObject?.[renderData?.product_id];
                    return (
                      <div className={"w-[150px]"} key={index}>
                        <MyTextField
                          type={"number"}
                          max={selectedProduct?.stocked_qty}
                          placeholder={"eg: 1"}
                          name={`products.${index}.quantity`}
                        />
                      </div>
                    );
                  },
                },
                {
                  title: "Total",
                  render(renderData: PurchaseOrderProductInterface) {
                    const selectedProduct =
                      inventoryProductOptionsObject?.[renderData?.product_id];
                    return (
                      <div>
                        Rs.{" "}
                        {commaSeparator(
                          selectedProduct?.price * renderData?.quantity,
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
                              ProductRequestFormik.productValues({}),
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
              dataSource={values?.products}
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
                        const selectedProduct =
                          inventoryProductOptionsObject?.[
                            currentValue?.product_id
                          ];
                        return (
                          previousValue +
                          (selectedProduct?.price * currentValue?.quantity || 0)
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

export default EditProductRequestForm;
