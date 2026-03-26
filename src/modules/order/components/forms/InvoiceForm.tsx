import React, { useContext, useMemo } from "react";
import { FieldArray, useFormikContext } from "formik";
import { Popconfirm } from "antd";

import { MyButton, MyInput, MyVirtualizeTable } from "components";
import { AppIconType, IPackageInvoiceItem, IUserPackageOrderPayload } from "interfaces";
import { getCurrencyOptions, getINCOTerms, getUnitOptions } from "utils";
import { OptionContext } from "context";

import { InvoicePackageValues } from "../../formikValues";
import { getSerialNumberByPackage } from "../../helpers";

type InvoiceTableActions = {
  insert: (index: number, value: IPackageInvoiceItem) => void;
  remove: (index: number) => void;
};

const InvoiceItemTable = ({ remove, insert }: InvoiceTableActions) => {
  const { values } = useFormikContext<IUserPackageOrderPayload>();

  const headers = [
    "Package",
    "SR. No.",
    "Description",
    "HS Code",
    "Unit",
    "QTY.",
    "Unit Weight (Kg.)",
    "Unit Rate",
    "Actions",
  ];
  const packageNumbersKey =
    values?.invoice?.items?.map((item) => item?.packageNumber ?? "").join("|") || "";
  const vendorSerialKey =
    values?.itemsVendor?.map((item) => item?.serialNumber ?? "").join("|") || "";

  return (
    <MyVirtualizeTable
      data={values?.invoice?.items}
      headers={headers}
      tableRows={(index) => {
        const item = values?.invoice?.items?.[index];
        const serialNumber = getSerialNumberByPackage({
          items: values?.invoice.items,
          currentIndex: index,
          packageNumber: item?.packageNumber,
        });

        return (
          <>
            <td>
              <MyInput
                placeholder={"Package"}
                options={values?.itemsVendor?.map((entry) => ({
                  label: entry?.serialNumber,
                  value: entry?.serialNumber,
                }))}
                inputSize={"large"}
                inputType={"select"}
                name={`invoice.items.${index}.packageNumber`}
                isRequired
              />
            </td>
            <td className={"min-w-[100px] "}>
              <MyInput
                placeholder={"SR. No."}
                inputSize={"large"}
                name={`invoice.items.${index}.serialNumber`}
                value={serialNumber}
                isRequired
                disabled
              />
            </td>
            <td className={"min-w-[200px] "}>
              <MyInput
                placeholder={"Description"}
                inputSize={"large"}
                name={`invoice.items.${index}.particular`}
              />
            </td>
            <td className={"min-w-[100px] "}>
              <MyInput
                placeholder={"Code"}
                inputSize={"large"}
                name={`invoice.items.${index}.HS_CODE`}
              />
            </td>
            <td className={"min-w-[100px] "}>
              <MyInput
                placeholder={"unit"}
                inputType={"select"}
                options={getUnitOptions()}
                inputSize={"large"}
                name={`invoice.items.${index}.unitType`}
              />
            </td>
            <td className={"min-w-[100px] "}>
              <MyInput
                placeholder={"0"}
                inputType={"number"}
                inputSize={"large"}
                name={`invoice.items.${index}.quantity`}
              />
            </td>
            <td className={"min-w-[100px]"}>
              <MyInput
                placeholder={"0.00"}
                inputType={"number"}
                inputSize={"large"}
                name={`invoice.items.${index}.unitWeight`}
              />
            </td>
            <td className={"min-w-[100px]"}>
              <MyInput
                placeholder={"0.00"}
                inputSize={"large"}
                inputType={"number"}
                name={`invoice.items.${index}.unitRate`}
              />
            </td>
            <td>
              <div className={"flex  gap-2 "}>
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
                  onClick={() => insert(index + 1, InvoicePackageValues())}
                />
              </div>
            </td>
          </>
        );
      }}
      key={`${packageNumbersKey}-${vendorSerialKey}`}
    />
  );
};

export function InvoiceForm() {
  const { values, setFieldValue } = useFormikContext<IUserPackageOrderPayload>();
  const {
    options: { commodity },
  } = useContext(OptionContext);

  const commodityMap = useMemo(
    () => new Map(commodity?.map((entry) => [entry._id, entry.name])),
    [commodity]
  );

  const copyPackageItems = async () => {
    let count = 1;
    const newInvoiceItems: IPackageInvoiceItem[] =
      values?.itemsVendor?.flatMap((item) => {
        const mappedCommodityLabels =
          item?.commodity?.reduce<string[]>((labels, commodityItem) => {
            const commodityLabel =
              typeof commodityItem === "string"
                ? commodityMap.get(commodityItem) ?? commodityItem
                : commodityItem?.name;

            if (commodityLabel) {
              labels.push(commodityLabel);
            }

            return labels;
          }, []) || [];

        if (!mappedCommodityLabels.length) {
          return {
            ...InvoicePackageValues({
              packageNumber: item?.serialNumber,
              particular: item?.description,
              serialNumber: count++,
              quantity: 1,
            }),
          };
        }

        return mappedCommodityLabels.map((commodityName) => ({
          ...InvoicePackageValues({
            packageNumber: item?.serialNumber,
            particular: commodityName,
            serialNumber: count++,
            quantity: 1,
          }),
        }));
      }) || [];

    await setFieldValue("invoice.items", newInvoiceItems);
  };

  const stats = (() => {
    let totalAmount = 0;
    let totalWeight = 0;
    let totalQuantity = 0;

    values?.invoice?.items?.forEach((entry) => {
      totalWeight += (entry?.unitWeight || 0) * (entry?.quantity || 0);
      totalAmount += (entry?.unitRate || 0) * (entry?.quantity || 0);
      totalQuantity += Number(entry?.quantity) || 0;
    });

    return {
      totalAmount,
      totalWeight,
      totalQuantity,
    };
  })();

  const details = {
    "Total Quantity:": stats?.totalQuantity?.toFixed(2),
    "Total Weight:": stats?.totalWeight?.toFixed(2),
    "Total Amount:": stats?.totalAmount?.toFixed(2),
  };

  return (
    <div className={"flex flex-col gap-4 p-4 bg-white rounded-3xl"}>
      <div className={"flex items-center gap-5 justify-between select-none"}>
        <div className={"flex items-center gap-2  cursor-pointer select-none "}>
          <span className={"font-semibold text-base"}>Invoice</span>
        </div>
        <Popconfirm
          title="Sync invoice items?"
          description="This will overwrite current invoice item rows from parcels."
          okText="Sync"
          cancelText="Cancel"
          onConfirm={() => {
            void copyPackageItems();
          }}
        >
          <MyButton
            name={"Sync"}
            size={"small"}
            variant={"outlined"}
            color={"blue"}
            iconType={AppIconType.REFRESH}
          />
        </Popconfirm>
      </div>
      <div className={"flex flex-col gap-2 w-full"}>
        <div className={"grid grid-cols-5 gap-x-5 gap-y-2"}>
          <MyInput
            inputSize={"large"}
            name={`invoice.invoiceNumber`}
            placeholder={"Enter invoice number"}
            label={"Invoice Number"}
          />
          <MyInput
            inputSize={"large"}
            inputType={"date"}
            name={`invoice.invoiceDate`}
            label={"Invoice Date"}
          />
          <MyInput
            inputSize={"large"}
            placeholder={"Enter reference number"}
            name={`invoice.referenceNumber`}
            label={"Reference Number"}
            inputType={"number"}
          />
          <MyInput
            inputSize={"large"}
            placeholder={"Select currency"}
            options={getCurrencyOptions()}
            inputType={"select"}
            name={`invoice.currency`}
            label={"Currency"}
          />
          <MyInput
            inputSize={"large"}
            name={`invoice.shipmentValue`}
            placeholder={"Enter shipment value"}
            label={"Shipment Value"}
            inputType={"number"}
          />
          <MyInput
            inputSize={"large"}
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
            inputSize={"large"}
            inputType={"select"}
            options={getINCOTerms()}
            placeholder={"Enter INCO terms"}
            name={`invoice.INCOTerms`}
            label={"INCO Terms"}
          />
          <div className={"col-span-3"}>
            <MyInput
              inputSize={"large"}
              placeholder={"Enter invoice note"}
              name={`invoice.note`}
              label={"Note"}
            />
          </div>
        </div>
        <div className={"flex items-center gap-5 justify-end  pt-2 "}>
          {Object.keys(details)?.map((key) => (
            <div key={key} className={"flex items-center gap-2 text-xs "}>
              <span>{key}</span>
              <span className={"bg-gray-100 text-black p-1 px-2 rounded-sm"}>
                {details[key as keyof typeof details]}
              </span>
            </div>
          ))}
        </div>
        <FieldArray
          name={"invoice.items"}
          render={({ push, remove, insert }) => {
            if (values?.invoice?.items?.length < 1) {
              return (
                <div>
                  <MyButton
                    color={"blue"}
                    variant={"outlined"}
                    size={"middle"}
                    name={"Add invoice items"}
                    iconType={AppIconType.ADD}
                    onClick={() => push(InvoicePackageValues())}
                  />
                </div>
              );
            }

            return (
              <div className={"h-[300px] overflow-x-scroll"}>
                <InvoiceItemTable remove={remove} insert={insert} />
              </div>
            );
          }}
        />
      </div>
    </div>
  );
}
