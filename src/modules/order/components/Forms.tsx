import React, { useContext, useEffect, useMemo, useState } from "react";
import { MyButton, MyInput, MyModal, MyTable } from "components";
import { FieldArray, useFormikContext } from "formik";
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
  getUnitOptions,
} from "utils";
import { calculatePackageWeight, OrderFormik } from "../helpers";
import { OptionContext } from "context";
import { useApiManager, useAuthorization } from "hooks";
import { OrderContext } from "../context";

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

export function VendorPackageBulkForm() {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  const {
    options: { commodity },
  } = useContext(OptionContext);
  const stats = useMemo(() => {
    let totalVolWeight = 0,
      totalWeight = 0,
      totalChargeableWeight = 0;

    values?.itemsVendor?.forEach((e) => {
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
  }, [values?.itemsVendor]);
  return (
    <FieldArray
      name={"itemsVendor"}
      render={({ push, remove, insert }) => {
        const TableColumns: ITableColumns<IOrderItems>[] = [
          {
            title: "S.N.",
            render: (values, record, index) => {
              return <>{record?.serialNumber || index + 1}.</>;
            },
          },
          {
            title: "Description",
            render: (values, record, index) => {
              return (
                <div className={"min-w-[200px]"}>
                  <MyInput
                    inputSize={"small"}
                    name={`itemsVendor.${index}.description`}
                    placeholder={"Enter title"}
                  />
                </div>
              );
            },
          },
          {
            title: "Commodity",
            render: (values, record, index) => {
              return (
                <div className={"min-w-[200px]"}>
                  <MyInput
                    name={`itemsVendor.${index}.commodity`}
                    inputSize={"small"}
                    inputType={"select"}
                    options={getCommodityOptions(commodity)}
                    placeholder={"Select commodity"}
                  />
                </div>
              );
            },
          },
          {
            title: "L (cm.)",
            render: (values, record, index) => {
              return (
                <MyInput
                  inputSize={"small"}
                  inputType={"number"}
                  name={`itemsVendor.${index}.length`}
                  placeholder={"eg: 10cm"}
                />
              );
            },
          },
          {
            title: "B (cm.)",
            render: (values, record, index) => {
              return (
                <MyInput
                  inputSize={"small"}
                  inputType={"number"}
                  name={`itemsVendor.${index}.breadth`}
                  placeholder={"eg: 10cm"}
                />
              );
            },
          },
          {
            title: "H (cm.)",
            render: (values, record, index) => {
              return (
                <MyInput
                  inputSize={"small"}
                  inputType={"number"}
                  name={`itemsVendor.${index}.height`}
                  placeholder={"eg: 10cm"}
                />
              );
            },
          },
          {
            title: "WT.",
            render: (values, record, index) => {
              return (
                <MyInput
                  inputSize={"small"}
                  name={`itemsVendor.${index}.weight`}
                  inputType={"number"}
                  placeholder={"Eg: 1"}
                />
              );
            },
          },
          {
            title: "Vol. WT.",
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
                          serialNumber: values?.invoice?.items?.length + 1,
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
                "bg-black text-white  flex items-center justify-between p-2 px-4 rounded-t-lg"
              }
            >
              <span>Package Items</span>
            </div>
            <div className={"flex items-center gap-5 justify-end"}>
              <div className={"flex items-center gap-2 text-sm "}>
                <span>Total weight:</span>
                <span className={"bg-red-500 text-white p-1 px-2 rounded-sm"}>
                  {stats?.totalWeight || 0} kg.
                </span>
              </div>
              <div className={"flex items-center gap-2 text-sm "}>
                <span>Volumetric weight:</span>
                <span className={"bg-red-500 text-white p-1 px-2 rounded-sm"}>
                  {stats?.totalVolWeight || 0} kg.
                </span>
              </div>
              <div className={"flex items-center gap-2 text-sm "}>
                <span>Total chargeable weight:</span>
                <span className={"bg-red-500 text-white p-1 px-2 rounded-sm"}>
                  {stats?.totalWeight || 0} kg.
                </span>
              </div>
            </div>
            <div className={"p-4"}>
              <MyTable columns={TableColumns} data={values?.itemsVendor} />
              {values?.itemsVendor?.length < 1 && (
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

  const copyPackageItems = async () => {
    if (!values?.copyPackageToInvoice) return;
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

  useEffect(() => {
    copyPackageItems();
  }, [values?.itemsVendor, values?.copyPackageToInvoice]);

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

  return (
    <div className={"flex flex-col gap-2"}>
      <div
        className={
          "flex items-center justify-between gap-2 bg-black text-white p-2 px-4 rounded-t-lg"
        }
      >
        <span className={""}>Shipment Invoice Details</span>
        <div className={"flex items-center gap-2"}>
          <MyInput inputType={"checkbox"} name={"copyPackageToInvoice"} />
          <span className={"text-sm"}>Copy Package Items to Invoice Items</span>
        </div>
      </div>
      <div className={"flex flex-col gap-2 p-4"}>
        <div className={"grid grid-cols-4 gap-x-5 gap-y-2"}>
          <MyInput
            name={`invoice.invoiceNumber`}
            placeholder={"Enter invoice number"}
            label={"Invoice Number"}
          />
          <MyInput
            inputType={"date"}
            name={`invoice.invoiceDate`}
            label={"Invoice Date"}
          />
          <MyInput
            placeholder={"Enter reference number"}
            name={`invoice.referenceNumber`}
            label={"Reference Number"}
            inputType={"number"}
          />
          <MyInput
            placeholder={"Enter invoice type"}
            name={`invoice.invoiceType`}
            label={"Invoice Type"}
          />
          <MyInput
            placeholder={"Select currency"}
            options={getCurrencyOptions()}
            inputType={"select"}
            name={`invoice.currency`}
            label={"Currency"}
          />
          <MyInput
            placeholder={"Enter INCO terms"}
            name={`invoice.INCOTerms`}
            label={"INCO Terms"}
          />
          <div className={"col-span-2"}>
            <MyInput
              placeholder={"Enter invoice note"}
              name={`invoice.note`}
              label={"Note"}
            />
          </div>
        </div>
        <div
          className={"flex items-center gap-5 justify-end border-t pt-2 mt-2"}
        >
          <div className={"flex items-center gap-2 text-sm "}>
            <span>Total Quantity:</span>
            <span className={"bg-red-500 text-white p-1 px-2 rounded-sm"}>
              {stats?.totalQuantity || 0}
            </span>
          </div>
          <div className={"flex items-center gap-2 text-sm "}>
            <span>Total Amount:</span>
            <span className={"bg-red-500 text-white p-1 px-2 rounded-sm"}>
              {values?.invoice?.currency || ""} {stats?.totalAmount || 0}
            </span>
          </div>
          <div className={"flex items-center gap-2 text-sm "}>
            <span>Total Weight:</span>
            <span className={"bg-red-500 text-white p-1 px-2 rounded-sm"}>
              {stats?.totalWeight || 0} kg.
            </span>
          </div>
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
                      inputSize={"small"}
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
                      inputSize={"small"}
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
                        inputSize={"small"}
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
                      inputSize={"small"}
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
                      inputSize={"small"}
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
                      inputSize={"small"}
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
                      inputSize={"small"}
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
                      inputSize={"small"}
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
                          insert(index + 1, OrderFormik.invoicePackageValues())
                        }
                      />
                    </div>
                  );
                },
              },
            ];
            return (
              <div className={"flex flex-col gap-2"}>
                <div></div>
                <MyTable columns={TableColumns} data={values?.invoice?.items} />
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

export const SourceDestinationCountryForm = () => {
  const { values, setFieldValue } = useFormikContext<IOrder>();
  const { isCourierCountryLoading, courierCountry, getCourierCountryHandler } =
    useApiManager();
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
  return (
    <>
      <MyInput
        name={"sourceCountry"}
        inputType={"select"}
        label={"Source country"}
        isRequired
        placeholder={"Select country"}
        options={SourceCountry?.map((e) => ({
          value: e,
          label: e,
        }))}
      />{" "}
      <MyInput
        name={"destinationCountry"}
        inputType={"select"}
        label={"Destination country"}
        placeholder={"Select country"}
        isRequired
        options={DestinationCountry?.map((e) => ({
          value: e,
          label: e,
        }))}
      />
    </>
  );
};

export const FITBillingForm = () => {
  const { values, handleSubmit } = useFormikContext<IUserPackageOrderPayload>();
  const { getDeliveryTypeHandler, deliveryTypes } = useApiManager();
  const [freightCharge, setFreightCharge] = useState<Partial<IFreightCharge>>(
    {},
  );
  const { currentVendorId } = useAuthorization();
  const { getBillDetailsHandler } = useContext(OrderContext);

  const totalWeight = useMemo(() => {
    return calculatePackageWeight(values?.itemsVendor) || 0;
  }, [values?.itemsVendor]);
  useEffect(() => {
    (async () => {
      if (!(values?.sourceCountry && values?.destinationCountry)) return;
      await getDeliveryTypeHandler(
        values?.sourceCountry,
        values?.destinationCountry,
      );
    })();
  }, [values?.sourceCountry, values?.destinationCountry, totalWeight]);
  useEffect(() => {
    if (!values?.deliveryType) return;
    (async () => {
      const data = await getBillDetailsHandler({
        vendor: currentVendorId,
        deliveryType: values?.deliveryType,
        sourceCountry: values?.sourceCountry,
        destinationCountry: values?.destinationCountry,
        weight: totalWeight,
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

  return (
    <>
      <MyInput
        name={"deliveryType"}
        label={"Delivery type"}
        inputType={"select"}
        isRequired
        placeholder={"Select delivery type"}
        options={getDeliveryTypeOptions(deliveryTypes?.docs)}
      />

      {values?.deliveryType && (
        <div
          className={`flex flex-col gap-2 border-t p-2 text-gray-500 text-sm`}
        >
          <div className={"grid grid-cols-[1fr_50px]"}>
            <span className={""}>Base charge</span>
            <span>Rs. {freightCharge?.baseCharge || 0}</span>
          </div>
          <div className={"grid grid-cols-[1fr_50px]"}>
            <span>Freight charge</span>
            <span>Rs. {freightCharge?.freightCharge || 0}</span>
          </div>
          {/*extra charges*/}
          <FieldArray name={"charges"}>
            {({ push, remove }) => {
              const DeleteIcon = getIconsHandler(AppIconType.DELETE);
              return (
                <div>
                  <div className={"flex flex-col "}>
                    {values?.charges?.map((e, key) => {
                      return (
                        <div
                          key={key}
                          className={
                            "grid grid-cols-[1fr_100px] gap-10 items-center"
                          }
                        >
                          <MyInput
                            inputSize={"small"}
                            name={`charges.${key}.label`}
                            placeholder={"Label "}
                          />
                          <div className={"flex items-center gap-2"}>
                            <MyInput
                              inputSize={"small"}
                              inputType={"number"}
                              name={`charges.${key}.amount`}
                              placeholder={"Rs. 0.00 "}
                            />
                            <DeleteIcon
                              className={
                                "text-red-500 text-[30px] cursor-pointer"
                              }
                              onClick={() => remove(key)}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div>
                    <MyButton
                      variant={"text"}
                      size={"small"}
                      onClick={() => push(OrderFormik.charges())}
                      iconType={AppIconType.ADD}
                      name={"Add charges"}
                      color={"blue"}
                    />
                  </div>
                </div>
              );
            }}
          </FieldArray>
          <div
            className={
              "grid grid-cols-[1fr_50px] border-t  pt-2 pb-2 text-primary"
            }
          >
            <span>Total order amount</span>
            <span>Rs. {totalOrderAmount || 0}</span>
          </div>
          <MyButton onClick={() => handleSubmit()} name={"Confirm"} />
        </div>
      )}
    </>
  );
};
