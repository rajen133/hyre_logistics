import React, { useContext, useEffect, useMemo, useState } from "react";
import { MyButton, MyInput, MyModal, MyTable } from "components";
import { FieldArray, Form, Formik, useFormikContext } from "formik";
import {
  AppIconType,
  IFreightCharge,
  IOrder,
  IOrderItems,
  IPackageInvoiceItem,
  ITableColumns,
  IUserPackageOrderPayload,
} from "interfaces";
import {
  calcVolumetricWeight,
  getCommodityOptions,
  getCurrencyOptions,
  getDeliveryTypeOptions,
  getIconsHandler,
  getINCOTerms,
  getUnitOptions,
  getVendorOptions,
} from "utils";
import { calculatePackageWeight, OrderFormik } from "../helpers";
import { OptionContext } from "context";
import { useApiManager, useAuthorization, useScreenSize } from "hooks";
import { ActivityContext, OrderContext } from "../context";

export function PickupDetailsForm({
  hideSelfDropField,
}: {
  hideSelfDropField?: boolean;
}) {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  return (
    <div className={"flex flex-col gap-2"}>
      <div
        className={
          " flex sm:items-center items-start sm:flex-row flex-col gap-2"
        }
      >
        {!hideSelfDropField && (
          <MyInput
            label={"Self drop-off at courier"}
            inputType={"checkbox"}
            name={`isSelfDrop`}
          />
        )}
        <MyInput
          label={"Shipment Includes Document?"}
          inputType={"checkbox"}
          name={`isDox`}
        />
      </div>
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
      />
    </div>
  );
}

export function ConsigneeForm() {
  return (
    <div className={"flex flex-col gap-2"}>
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
      <div className={"grid grid-cols-2 items-start gap-2"}>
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
        <div className={"grid grid-cols-2 gap-2 items-start"}>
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
            placeholder={"Enter state"}
            label={"State"}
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
  const {
    options: { deliveryPartner },
  } = useContext(OptionContext);
  return (
    <>
      <MyInput
        name={"vendor"}
        isRequired
        inputType={"select"}
        placeholder={"Select delivery partner"}
        options={getVendorOptions(deliveryPartner)}
        label={"Delivery Partner"}
      />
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
          placeholder={"0.00"}
          label={"Approx. weight (KG.)"}
        />{" "}
        <MyInput
          name={`${prefix}.quantityInBox`}
          isRequired
          inputType={"number"}
          placeholder={"0"}
          label={"No. of items"}
        />
      </div>
      <div className={"grid grid-cols-3 items-start gap-5 "}>
        <MyInput
          inputType={"number"}
          name={`${prefix}.length`}
          isRequired
          placeholder={"0.00"}
          label={"Length (cm)"}
        />{" "}
        <MyInput
          inputType={"number"}
          name={`${prefix}.breadth`}
          isRequired
          placeholder={"0.00"}
          label={"Breadth (cm)"}
        />{" "}
        <MyInput
          inputType={"number"}
          name={`${prefix}.height`}
          isRequired
          placeholder={"0.00"}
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

export function PackageBulkForm({
  fieldName = "itemsVendor",
  hideOptionalFields,
}: {
  fieldName: string;
  hideOptionalFields?: boolean;
}) {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  const {
    options: { commodity },
  } = useContext(OptionContext);
  const { isSmScreen } = useScreenSize();
  const stats = useMemo(() => {
    let totalVolWeight = 0,
      totalWeight = 0,
      totalChargeableWeight = 0;
    values?.[fieldName]?.forEach((e) => {
      totalWeight += e?.weight;
      totalVolWeight += calcVolumetricWeight(e?.length, e?.breadth, e?.height);
      totalChargeableWeight += Math.max(
        calcVolumetricWeight(e?.length, e?.breadth, e?.height),
        e?.weight,
      );
    });

    return {
      totalVolWeight: totalVolWeight,
      totalWeight: totalWeight,
      totalChargeableWeight: totalChargeableWeight,
    };
  }, [values?.[fieldName]]);
  return (
    <FieldArray
      name={fieldName}
      render={({ push, remove, insert }) => {
        const TableColumns: ITableColumns<IOrderItems>[] = [
          {
            title: "S.N.",
            hidden: isSmScreen,
            render: (values, record, index) => {
              return <>{record?.serialNumber || index + 1}.</>;
            },
          },
          {
            title: "Package",
            hidden: !isSmScreen,
            render: (values, record, index) => {
              return (
                <div className={"flex flex-col gap-2"}>
                  <MyInput
                    placeholder={
                      "Contents of Parcel: Clothing, dried meat, and other miscellaneous items."
                    }
                    inputSize={"middle"}
                    name={`${fieldName}.${index}.description`}
                  />
                  {!hideOptionalFields && (
                    <MyInput
                      placeholder={"Select commodities"}
                      name={`${fieldName}.${index}.commodity`}
                      inputSize={"middle"}
                      inputType={"select"}
                      options={getCommodityOptions(commodity)}
                    />
                  )}
                  {!hideOptionalFields && (
                    <div className={"grid grid-cols-3 gap-2 text-xs"}>
                      <div className={"flex items-center gap-1 "}>
                        <span className={"text-gray-500"}>L(cm):</span>
                        <MyInput
                          inputSize={"middle"}
                          inputType={"number"}
                          name={`${fieldName}.${index}.length`}
                          placeholder={"0.00"}
                        />
                      </div>{" "}
                      <div className={"flex items-center gap-1"}>
                        <span className={"text-gray-500"}>B(cm):</span>
                        <MyInput
                          inputSize={"middle"}
                          inputType={"number"}
                          name={`${fieldName}.${index}.breadth`}
                          placeholder={"0.00"}
                        />
                      </div>
                      <div className={"flex items-center gap-1"}>
                        <span className={"text-gray-500"}>H(cm):</span>
                        <MyInput
                          inputSize={"middle"}
                          inputType={"number"}
                          name={`${fieldName}.${index}.height`}
                          placeholder={"0.00"}
                        />
                      </div>
                    </div>
                  )}
                  <div className={"grid grid-cols-3 gap-2"}>
                    <div className={"col-span-2"}>
                      <div className={"flex items-center gap-1 text-xs"}>
                        <div
                          className={"text-gray-500 text-xs whitespace-nowrap"}
                        >
                          WT. (K.G.)
                        </div>
                        <MyInput
                          inputSize={"middle"}
                          name={`${fieldName}.${index}.weight`}
                          inputType={"number"}
                          placeholder={"0.00"}
                        />
                      </div>
                    </div>
                    <div className={"flex items-center gap-2"}>
                      <MyButton
                        size={"small"}
                        variant={"outlined"}
                        color={"red"}
                        iconType={AppIconType.DELETE}
                        onClick={() => remove(index)}
                      />
                      <MyButton
                        size={"small"}
                        variant={"outlined"}
                        color={"blue"}
                        iconType={AppIconType.ADD}
                        onClick={() =>
                          insert(
                            index + 1,
                            OrderFormik.packageValues({
                              serialNumber: values?.[fieldName]?.length + 1,
                            }),
                          )
                        }
                      />
                    </div>
                  </div>
                </div>
              );
            },
          },
          {
            title: "Description",
            hidden: isSmScreen,
            render: (values, record, index) => {
              return (
                <div className={"min-w-[200px]"}>
                  <MyInput
                    placeholder={
                      "Contents of Parcel: Clothing, dried meat, and other miscellaneous items."
                    }
                    inputSize={"middle"}
                    name={`${fieldName}.${index}.description`}
                  />
                </div>
              );
            },
          },
          {
            title: "Commodity",
            hidden: isSmScreen || hideOptionalFields,
            render: (values, record, index) => {
              return (
                <div className={"min-w-[200px]"}>
                  <MyInput
                    name={`${fieldName}.${index}.commodity`}
                    inputSize={"middle"}
                    inputType={"select"}
                    options={getCommodityOptions(commodity)}
                  />
                </div>
              );
            },
          },
          {
            title: "L (cm.)",
            hidden: isSmScreen || hideOptionalFields,

            render: (values, record, index) => {
              return (
                <MyInput
                  inputSize={"middle"}
                  inputType={"number"}
                  name={`${fieldName}.${index}.length`}
                  placeholder={"0.00"}
                />
              );
            },
          },
          {
            title: "B (cm.)",
            hidden: isSmScreen || hideOptionalFields,

            render: (values, record, index) => {
              return (
                <MyInput
                  inputSize={"middle"}
                  inputType={"number"}
                  name={`${fieldName}.${index}.breadth`}
                  placeholder={"0.00"}
                />
              );
            },
          },
          {
            title: "H (cm.)",
            hidden: isSmScreen || hideOptionalFields,

            render: (values, record, index) => {
              return (
                <MyInput
                  inputSize={"middle"}
                  inputType={"number"}
                  name={`${fieldName}.${index}.height`}
                  placeholder={"0.00"}
                />
              );
            },
          },
          {
            title: hideOptionalFields ? "Weight K.G." : "WT.",
            hidden: isSmScreen,
            width: 150,
            render: (values, record, index) => {
              return (
                <MyInput
                  inputSize={"middle"}
                  name={`${fieldName}.${index}.weight`}
                  inputType={"number"}
                  placeholder={"0.00"}
                />
              );
            },
          },
          {
            title: "Vol. WT.",
            hidden: isSmScreen || hideOptionalFields,

            render: (values, record, index) => {
              return `${calcVolumetricWeight(
                record?.length,
                record?.breadth,
                record?.height,
              )} KG.`;
            },
          },
          {
            title: "Chargeable WT.",
            hidden: isSmScreen || hideOptionalFields,

            render: (values, record, index) => {
              return `${
                Math.max(
                  calcVolumetricWeight(
                    record?.length,
                    record?.breadth,
                    record?.height,
                  ),
                  record.weight,
                ) || 0
              } KG.`;
            },
          },
          {
            title: "",
            hidden: isSmScreen,
            render: (a, record, index) => {
              return (
                <div className={"flex items-center gap-2"}>
                  <MyButton
                    size={"small"}
                    variant={"outlined"}
                    color={"red"}
                    iconType={AppIconType.DELETE}
                    onClick={() => remove(index)}
                  />
                  <MyButton
                    size={"small"}
                    variant={"outlined"}
                    color={"blue"}
                    iconType={AppIconType.ADD}
                    onClick={() =>
                      insert(
                        index + 1,
                        OrderFormik.packageValues({
                          serialNumber: values?.[fieldName]?.length + 1,
                        }),
                      )
                    }
                  />
                </div>
              );
            },
          },
        ];
        return (
          <div className={"flex flex-col gap-2"}>
            <div
              className={
                "flex sm:items-center items-start  gap-2 justify-between border-b pb-2 px-2"
              }
            >
              <span className={"font-medium "}>Package Items</span>
              <div
                className={
                  "flex items-center sm:gap-5 gap-x-5 gap-y-2 flex-wrap"
                }
              >
                <div className={"flex items-center gap-2 text-xs "}>
                  <span>Total weight:</span>
                  <span
                    className={"bg-gray-100 text-black p-1 px-2 rounded-sm"}
                  >
                    {stats?.totalWeight || 0} kg.
                  </span>
                </div>

                {!hideOptionalFields && (
                  <>
                    <div className={"flex items-center gap-2 text-xs "}>
                      <span>Volumetric weight:</span>
                      <span
                        className={"bg-gray-100 text-black p-1 px-2 rounded-sm"}
                      >
                        {stats?.totalVolWeight || 0} kg.
                      </span>
                    </div>
                    <div className={"flex items-center gap-2 text-xs "}>
                      <span>Total chargeable weight:</span>
                      <span
                        className={"bg-gray-100 text-black p-1 px-2 rounded-sm"}
                      >
                        {stats?.totalChargeableWeight || 0} kg.
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
            <MyTable columns={TableColumns} data={values?.[fieldName]} />
            {values?.[fieldName]?.length < 1 && (
              <div>
                <MyButton
                  color={"blue"}
                  variant={"outlined"}
                  size={"middle"}
                  name={"Add"}
                  iconType={AppIconType.ADD}
                  onClick={() =>
                    push(
                      OrderFormik.packageValues({
                        serialNumber: 1,
                      }),
                    )
                  }
                />
              </div>
            )}
          </div>
        );
      }}
    />
  );
}

export function InvoiceForm() {
  const { values, setFieldValue } =
    useFormikContext<IUserPackageOrderPayload>();
  const {
    optionObject: { commodityObject },
  } = useContext(OptionContext);
  const CheckIcon = getIconsHandler(AppIconType.CHECK_FILL);
  const CheckCircleIcon = getIconsHandler(AppIconType.CHECK_SQUARE);
  const [showInvoice, setShowInvoice] = useState(false);
  const copyPackageItems = async () => {
    let count = 1;
    const newInvoiceItems: IPackageInvoiceItem[] =
      values?.itemsVendor?.flatMap((item) => {
        if (!item?.commodity?.length) {
          return {
            ...OrderFormik.invoicePackageValues({
              packageNumber: item?.serialNumber,
              particular: item?.description,
              serialNumber: count++,
              quantity: 1,
            }),
          };
        }

        return item.commodity.map((commodity) => ({
          ...OrderFormik.invoicePackageValues({
            packageNumber: item?.serialNumber,
            particular:
              commodityObject?.[typeof commodity == "string" ? commodity : ""]
                ?.name,
            serialNumber: count++,
            quantity: 1,
          }),
        }));
      }) || [];

    await setFieldValue("invoice.items", newInvoiceItems);
  };

  const stats = (() => {
    let totalAmount = 0,
      totalWeight = 0,
      totalQuantity = 0;

    values?.invoice?.items?.forEach((e) => {
      totalWeight += (e?.unitWeight || 0) * (e?.quantity || 0);
      totalAmount += (e?.unitRate || 0) * (e?.quantity || 0);
      totalQuantity += e?.quantity || 0;
    });

    return {
      totalAmount,
      totalWeight,
      totalQuantity,
    };
  })();

  const Details = {
    "Total Quantity:": stats?.totalQuantity,
    "Total Weight:": stats?.totalWeight,
    "Total Amount:": stats?.totalAmount,
  };

  return (
    <div className={"flex flex-col gap-2"}>
      <div
        className={
          "flex items-center gap-5 justify-between border-b pb-2 px-2 select-none"
        }
      >
        <div
          className={"flex items-center gap-2  cursor-pointer select-none "}
          onClick={() => setShowInvoice((e) => !e)}
        >
          <div className={"cursor-pointer text-xl"}>
            {showInvoice ? <CheckIcon /> : <CheckCircleIcon />}
          </div>
          <span className={"font-medium uppercase"}>
            Create shipment invoice?
          </span>
        </div>
        {showInvoice && (
          <MyButton
            name={"Sync"}
            onClick={() => copyPackageItems()}
            size={"small"}
            variant={"outlined"}
            color={"blue"}
            iconType={AppIconType.REFRESH}
          />
        )}
      </div>

      {showInvoice && (
        <div className={"flex flex-col gap-2 p-4"}>
          <div className={"grid grid-cols-5 gap-x-5 gap-y-2"}>
            <MyInput
              inputSize={"middle"}
              name={`invoice.invoiceNumber`}
              placeholder={"Enter invoice number"}
              label={"Invoice Number"}
            />
            <MyInput
              inputSize={"middle"}
              inputType={"date"}
              name={`invoice.invoiceDate`}
              label={"Invoice Date"}
            />
            <MyInput
              inputSize={"middle"}
              placeholder={"Enter reference number"}
              name={`invoice.referenceNumber`}
              label={"Reference Number"}
              inputType={"number"}
            />
            <MyInput
              inputSize={"middle"}
              name={`invoice.shipmentValue`}
              placeholder={"Enter shipment value"}
              label={"Shipment Value"}
            />
            <MyInput
              inputSize={"middle"}
              inputType={"select"}
              options={[
                {
                  label: "INVOICE & PACKAGE LIST",
                  value: "INVOICE & PACKAGE LIST",
                },
                {
                  label: "PROFORMA INVOICE",
                  value: "PROFORMA INVOICE",
                },
              ]}
              placeholder={"Enter invoice type"}
              name={`invoice.invoiceType`}
              label={"Invoice Type"}
            />
            <MyInput
              inputSize={"middle"}
              placeholder={"Select currency"}
              options={getCurrencyOptions()}
              inputType={"select"}
              name={`invoice.currency`}
              label={"Currency"}
            />
            <MyInput
              inputSize={"middle"}
              inputType={"select"}
              options={getINCOTerms()}
              placeholder={"Enter INCO terms"}
              name={`invoice.INCOTerms`}
              label={"INCO Terms"}
            />
            <div className={"col-span-3"}>
              <MyInput
                inputSize={"middle"}
                placeholder={"Enter invoice note"}
                name={`invoice.note`}
                label={"Note"}
              />
            </div>
          </div>
          <div
            className={"flex items-center gap-5 justify-end border-t pt-2 mt-2"}
          >
            {Object.keys(Details)?.map((key) => {
              return (
                <div key={key} className={"flex items-center gap-2 text-xs "}>
                  <span>{key}</span>
                  <span
                    className={"bg-gray-100 text-black p-1 px-2 rounded-sm"}
                  >
                    {Details?.[key]}
                  </span>
                </div>
              );
            })}
          </div>
          <FieldArray
            name={"invoice.items"}
            render={({ push, remove, insert }) => {
              const TableColumns: ITableColumns<IPackageInvoiceItem>[] = [
                {
                  title: "Package",
                  render: (v, record, index) => {
                    return (
                      <MyInput
                        options={values?.itemsVendor?.map((e) => ({
                          label: e?.serialNumber,
                          value: e?.serialNumber,
                        }))}
                        inputSize={"middle"}
                        inputType={"select"}
                        name={`invoice.items.${index}.packageNumber`}
                        isRequired
                      />
                    );
                  },
                },
                {
                  title: "SR. No.",
                  render: (values, record, index) => {
                    return (
                      <MyInput
                        inputSize={"middle"}
                        name={`invoice.items.${index}.serialNumber`}
                        isRequired
                      />
                    );
                  },
                },
                {
                  title: "Description",
                  ellipsis: true,
                  render: (values, record, index) => {
                    return (
                      <div className={""}>
                        <MyInput
                          inputSize={"middle"}
                          name={`invoice.items.${index}.particular`}
                        />
                      </div>
                    );
                  },
                },
                {
                  title: "HS Code",
                  render: (values, record, index) => {
                    return (
                      <MyInput
                        inputSize={"middle"}
                        name={`invoice.items.${index}.HS_CODE`}
                      />
                    );
                  },
                },
                {
                  title: "Unit",
                  render: (values, record, index) => {
                    return (
                      <MyInput
                        inputType={"select"}
                        options={getUnitOptions()}
                        inputSize={"middle"}
                        name={`invoice.items.${index}.unitType`}
                      />
                    );
                  },
                },
                {
                  title: "QTY.",
                  render: (values, record, index) => {
                    return (
                      <MyInput
                        inputType={"number"}
                        inputSize={"middle"}
                        name={`invoice.items.${index}.quantity`}
                      />
                    );
                  },
                },
                {
                  title: "Unit Weight (Kg.)",
                  ellipsis: true,
                  render: (values, record, index) => {
                    return (
                      <MyInput
                        inputType={"number"}
                        inputSize={"middle"}
                        name={`invoice.items.${index}.unitWeight`}
                      />
                    );
                  },
                },
                {
                  title: "Total Weight (Kg.)",
                  ellipsis: true,
                  render: (values, record, index) => {
                    return record?.unitWeight * record?.quantity || "";
                  },
                },
                {
                  title: "Unit Rate",
                  render: (values, record, index) => {
                    return (
                      <MyInput
                        inputSize={"middle"}
                        inputType={"number"}
                        name={`invoice.items.${index}.unitRate`}
                      />
                    );
                  },
                },
                {
                  title: "Total Rate",
                  ellipsis: true,
                  render: (a, record, index) => {
                    return `${values?.invoice?.currency || ""} ${record?.unitRate * record?.quantity || 0}`;
                  },
                },
                {
                  title: "",
                  render: (values, record, index) => {
                    return (
                      <div className={"flex  gap-2"}>
                        <MyButton
                          size={"small"}
                          variant={"outlined"}
                          color={"red"}
                          iconType={AppIconType.DELETE}
                          onClick={() => remove(index)}
                        />
                        <MyButton
                          size={"small"}
                          variant={"outlined"}
                          color={"blue"}
                          iconType={AppIconType.ADD}
                          onClick={() =>
                            insert(
                              index + 1,
                              OrderFormik.invoicePackageValues(),
                            )
                          }
                        />
                      </div>
                    );
                  },
                },
              ];
              return (
                <div className={"flex flex-col gap-2"}>
                  <MyTable
                    columns={TableColumns}
                    data={values?.invoice?.items}
                  />
                  {values?.invoice?.items?.length < 1 && (
                    <div>
                      <MyButton
                        color={"blue"}
                        variant={"outlined"}
                        size={"middle"}
                        name={"Add"}
                        iconType={AppIconType.ADD}
                        onClick={() => push(OrderFormik.invoicePackageValues())}
                      />
                    </div>
                  )}
                </div>
              );
            }}
          />
        </div>
      )}
    </div>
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
            "flex flex-col bg-white border p-2 rounded-md text-sm text-gray-500"
          }
        >
          <div className={"flex items-center justify-between"}>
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
          name={"Add receiver details"}
        />
      )}
      {isOpen && (
        <MyModal title={"Receiver Details"} onCancel={() => setOpen(false)}>
          <div className={"flex flex-col gap-4"}>
            <ConsigneeForm />
            <MyButton name={"Submit"} onClick={onSubmit} />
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
            "flex flex-col bg-white border p-2 rounded-md text-sm text-gray-500"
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
          name={"Add sender details"}
        />
      )}
      {isOpen && (
        <MyModal title={"Sender Details"} onCancel={() => setOpen(false)}>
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

export const SourceDestinationCountryForm = ({
  onlyCountry,
  hideLabel,
}: {
  onlyCountry?: boolean;
  hideLabel?: boolean;
}) => {
  const { values, setFieldValue } = useFormikContext<IOrder>();
  const {
    isCourierCountryLoading,
    courierCountry,
    getCourierCountryHandler,
    getDeliveryTypeHandler,
    deliveryTypes,
  } = useApiManager();
  const SourceCountry = useMemo(() => {
    return Object.keys(courierCountry || {});
  }, [isCourierCountryLoading, courierCountry]);

  const DestinationCountry = useMemo(() => {
    return courierCountry?.[values?.sourceCountry] || [];
  }, [isCourierCountryLoading, courierCountry, values?.sourceCountry]);

  useEffect(() => {
    (async () => {
      if (!values?.sourceCountry) return;
      if (values?.destinationCountry) return;
      await setFieldValue("destinationCountry", DestinationCountry?.[0] || "");
    })();
  }, [SourceCountry, DestinationCountry, values?.sourceCountry]);
  useEffect(() => {
    (async () => {
      if (values?.sourceCountry) return;
      await setFieldValue("sourceCountry", SourceCountry?.[0] || "");
    })();
  }, [SourceCountry]);
  useEffect(() => {
    (async () => {
      await getCourierCountryHandler();
    })();
  }, []);

  useEffect(() => {
    (async () => {
      if (!(values?.sourceCountry && values?.destinationCountry)) return;
      await getDeliveryTypeHandler(
        values?.sourceCountry,
        values?.destinationCountry,
      );
    })();
  }, [values?.sourceCountry, values?.destinationCountry]);

  return (
    <>
      <MyInput
        name={"sourceCountry"}
        inputType={"select"}
        inputSize={onlyCountry ? "large" : "middle"}
        label={!hideLabel && "Source country"}
        isRequired
        onChange={async () => {
          await setFieldValue("destinationCountry", "");
        }}
        placeholder={"Source country"}
        options={SourceCountry?.map((e) => ({
          value: e,
          label: e,
        }))}
      />{" "}
      <MyInput
        inputSize={onlyCountry ? "large" : "middle"}
        name={"destinationCountry"}
        label={!hideLabel && "Destination country"}
        inputType={"select"}
        placeholder={"Destination country"}
        isRequired
        options={DestinationCountry?.map((e) => ({
          value: e,
          label: e,
        }))}
      />
      {!onlyCountry && (
        <MyInput
          inputSize={"middle"}
          label={!hideLabel && "Delivery type"}
          name={"deliveryType"}
          inputType={"select"}
          isRequired
          placeholder={"Delivery type"}
          options={getDeliveryTypeOptions(deliveryTypes?.docs)}
        />
      )}
    </>
  );
};

export const FITBillingForm = () => {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  const [freightCharge, setFreightCharge] = useState<Partial<IFreightCharge>>(
    {},
  );
  const { currentVendorId } = useAuthorization();
  const { getBillDetailsHandler } = useContext(OrderContext);

  const totalWeight = useMemo(() => {
    return calculatePackageWeight(values?.itemsVendor);
  }, [values?.itemsVendor]);
  useEffect(() => {
    if (!values?.deliveryType) return;
    (async () => {
      const data = await getBillDetailsHandler({
        vendor: currentVendorId,
        deliveryType: values?.deliveryType,
        sourceCountry: values?.sourceCountry,
        destinationCountry: values?.destinationCountry,
        weight: Math.max(totalWeight?.totalVolWeight, totalWeight?.totalWeight),
      });
      setFreightCharge(data);
    })();
  }, [values?.deliveryType, totalWeight]);
  const totalOrderAmount = (() => {
    return values?.charges?.reduce(
      (previousValue, currentValue) => {
        return previousValue + currentValue?.amount;
      },
      (freightCharge?.freightCharge || 0) + (freightCharge?.baseCharge || 0),
    );
  })();

  if (!values?.deliveryType) {
    return <></>;
  }
  return (
    <div className={`flex flex-col gap-2   rounded-md border text-sm`}>
      <div className={"p-2 border-b font-medium text-sm"}>Billing Summery</div>
      {/*extra charges*/}
      <FieldArray name={"charges"}>
        {({ push, remove }) => {
          return (
            <div className={"flex flex-col gap-2 p-2 border-b "}>
              {values?.charges?.map((e, key) => {
                return (
                  <div
                    key={key}
                    className={
                      " grid grid-cols-[1fr_110px] gap-10 items-center"
                    }
                  >
                    <div className={"flex items-center gap-2"}>
                      <MyInput
                        placeholder={"Label"}
                        inputSize={"middle"}
                        name={`charges.${key}.title`}
                      />
                    </div>
                    <div className={"flex items-center gap-2"}>
                      <MyInput
                        inputSize={"middle"}
                        inputType={"number"}
                        name={`charges.${key}.amount`}
                        placeholder={"0.00 "}
                      />
                      <div>
                        <MyButton
                          variant={"outlined"}
                          size={"small"}
                          onClick={() => remove(key)}
                          iconType={AppIconType.DELETE}
                          color={"red"}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
              <div>
                <MyButton
                  variant={"outlined"}
                  size={"small"}
                  onClick={() => push(OrderFormik.charges())}
                  iconType={AppIconType.ADD}
                  name={"Charges"}
                  color={"blue"}
                />
              </div>
            </div>
          );
        }}
      </FieldArray>
      <div className={"p-2 pt-0 border-b "}>
        <div className={"grid grid-cols-[1fr_100px] "}>
          <span className={""}>Handling charge</span>
          <span>Rs. {freightCharge?.baseCharge || 0}</span>
        </div>
        <div className={"grid grid-cols-[1fr_100px] pt-2"}>
          <span>Freight charge</span>
          <span>Rs. {freightCharge?.freightCharge || 0}</span>
        </div>
      </div>
      <div className={"grid grid-cols-[1fr_100px] p-2"}>
        <span>Total order amount</span>
        <span>Rs. {totalOrderAmount || 0}</span>
      </div>
      <div className={"p-2 pt-0 "}>
        <MyButton
          size={"middle"}
          block
          htmlType={"submit"}
          name={"Confirm Order"}
        />
      </div>
    </div>
  );
};

export const ApplyCouponForm = ({
  details,
  activityId,
}: {
  details: IOrder;
  activityId: string;
}) => {
  const { applyCouponHandler, getDetailsHandler } = useContext(ActivityContext);
  const onSubmit = async (values: any) => {
    if (!values?.coupon) return;
    await applyCouponHandler(activityId, values?.coupon, {
      onSuccess: async () => {
        await getDetailsHandler(activityId);
      },
    });
  };

  if (details?.payment?.appliedCouponId?.code) {
    return <></>;
  }
  return (
    <Formik initialValues={{ coupon: "" }} onSubmit={onSubmit}>
      <Form
        className={"bg-white grid grid-cols-[auto_80px] gap-2 p-2 rounded-md"}
      >
        <MyInput name={"coupon"} placeholder={"Coupon code"} />
        <MyButton
          htmlType={"submit"}
          type={"text"}
          color={"default"}
          name={"Apply"}
          variant={"link"}
        />
      </Form>
    </Formik>
  );
};
