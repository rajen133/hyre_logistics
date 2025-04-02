import React, { useContext, useState } from "react";
import { MyButton, MyInput, MyModal, MyTable } from "components";
import { FieldArray, useFormikContext } from "formik";
import {
  AppIconType,
  IOrderItems,
  IPackageInvoiceItem,
  ITableColumns,
  IUserPackageOrderPayload,
} from "interfaces";
import {
  getCommodityOptions,
  getCurrencyOptions,
  getIconsHandler,
  getUnitOptions,
} from "utils";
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

export function VendorPackageBulkForm() {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  const {
    options: { commodity },
  } = useContext(OptionContext);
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
            title: "Weight (kg.)",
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
            title: "",
            render: (values, record, index) => {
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
                          serialNumber: index + 1,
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
  const { values } = useFormikContext<IUserPackageOrderPayload>();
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
          <MyInput
            placeholder={"Enter invoice note"}
            name={`invoice.note`}
            label={"Note"}
          />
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
                render: (values, record, index) => {
                  return record?.unitRate * record?.quantity || "";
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
                          insert(index, OrderFormik.invoicePackageValues())
                        }
                      />
                    </div>
                  );
                },
              },
            ];
            return (
              <div className={"flex flex-col gap-2"}>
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
