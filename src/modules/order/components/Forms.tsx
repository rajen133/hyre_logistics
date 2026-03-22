import React, { useContext, useEffect, useMemo, useState } from "react";
import { Popconfirm, Select } from "antd";

import moment from "moment";
import { FieldArray, Form, Formik, useField, useFormikContext } from "formik";

import { MyButton, MyInput, MyModal, MyTable, MyVirtualizeTable } from "components";
import {
  AppIconType,
  CountryType,
  CouponDiscountTypeEnum,
  ICommodity,
  IFreightCharge,
  IOrder,
  IPackageInvoiceItem,
  ITableColumns,
  IUserPackageOrderPayload,
  PackageStatusEnum,
} from "interfaces";
import {
  calcVolumetricWeight,
  capitalizeFirstLetter,
  getAddressHandler,
  getCommodityOptions,
  getCurrencyOptions,
  getDeliveryTypeOptions,
  getIconsHandler,
  getINCOTerms,
  getPhoneWithCountryCode,
  getUnitOptions,
  getVendorOptions,
  getWeightRangeOptions,
} from "utils";
import { OptionContext, OrderContext } from "context";
import { useApiManager, useAuthorization } from "hooks";

import {
  ChargesValues,
  ConsigneeValidationSchema,
  InvoicePackageValues,
  PackageItemsValues,
  ShipperValidationSchema,
} from "../formikValues";
import { ActivityContext } from "../context";
import {
  calculatePackageWeight,
  getAvailableDeliveryDescriptionSuggestions,
  getSerialNumberByPackage,
} from "../helpers";

import { BillingAmountDetails } from "./BillingDetailsComponent";

type CommodityOption = {
  label: string;
  value: string;
};

const VendorCommoditySelect = ({
  index,
  commodityOptions,
  commodityOptionValues,
}: {
  index: number;
  commodityOptions: CommodityOption[];
  commodityOptionValues: Set<string>;
}) => {
  const [commodityField, , commodityHelpers] = useField<Array<ICommodity | string>>(
    `itemsVendor.${index}.commodity`
  );
  const [customCommodityField, , customCommodityHelpers] = useField<string[]>(
    `itemsVendor.${index}.customCommodity`
  );

  const rowCommodityOptions = useMemo(
    () =>
      (commodityField.value || [])
        .filter((item): item is ICommodity => typeof item !== "string")
        .map((item) => ({ label: item?.name || item?._id, value: item?._id })),
    [commodityField.value]
  );

  const mergedCommodityOptions = useMemo(() => {
    const optionsMap = new Map<string, CommodityOption>();
    [...commodityOptions, ...rowCommodityOptions].forEach((option) => {
      if (!option?.value) return;
      optionsMap.set(option.value, option);
    });
    return Array.from(optionsMap.values());
  }, [commodityOptions, rowCommodityOptions]);

  const rowCommodityIDSet = useMemo(
    () =>
      new Set(
        (commodityField.value || [])
          .map((item) => (typeof item === "string" ? item : item?._id))
          .filter(Boolean)
      ),
    [commodityField.value]
  );

  const selectedValues = useMemo(
    () =>
      Array.from(
        new Set([
          ...(commodityField.value || [])
            .map((item) => (typeof item === "string" ? item : item?._id))
            .filter(Boolean),
          ...(customCommodityField.value || []),
        ])
      ),
    [commodityField.value, customCommodityField.value]
  );

  return (
    <Select
      mode={"tags"}
      showSearch
      placeholder={"Select or type commodities"}
      size={"large"}
      className={"w-full"}
      options={mergedCommodityOptions}
      optionFilterProp={"label"}
      tokenSeparators={[","]}
      value={selectedValues}
      filterOption={(input, option) =>
        String(option?.label || "")
          .toLowerCase()
          .includes(input.toLowerCase())
      }
      onChange={(values: string[]) => {
        const commodityIDs: string[] = [];
        const customCommodity: string[] = [];

        values?.forEach((value) => {
          const trimmedValue = value?.trim();
          if (!trimmedValue) return;
          if (commodityOptionValues.has(trimmedValue) || rowCommodityIDSet.has(trimmedValue)) {
            commodityIDs.push(trimmedValue);
          } else {
            customCommodity.push(trimmedValue);
          }
        });

        commodityHelpers.setValue(Array.from(new Set(commodityIDs)));
        customCommodityHelpers.setValue(Array.from(new Set(customCommodity)));
      }}
    />
  );
};

export function PickupDetailsForm({
  hideSelfDropField,
  hidePackageDetails,
}: {
  hideSelfDropField?: boolean;
  hidePackageDetails?: boolean;
}) {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  return (
    <div className={"flex flex-col gap-2"}>
      <div className={" flex sm:items-center items-start sm:flex-row flex-col gap-2"}>
        {!hideSelfDropField && (
          <MyInput label={"Self drop-off at courier"} inputType={"checkbox"} name={`isSelfDrop`} />
        )}
        <MyInput label={"Shipment Includes Document?"} inputType={"checkbox"} name={`isDox`} />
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
      {!hidePackageDetails && (
        <div className={"flex flex-col gap-2"}>
          <span className={"font-medium text-sm"}>
            What to deliver <span className={"text-red-500"}>*</span>
          </span>
          <DeliveryDescriptionField />
          <MyInput
            name="itemsCustomer.0.weight"
            inputType="number"
            allowHalfStepOnly
            label={"Approx. weight K.G."}
            placeholder="Courier approx. weight"
            isRequired
          />
        </div>
      )}
    </div>
  );
}

export function DeliveryDescriptionField() {
  const [field, meta, helpers] = useField<string>("itemsCustomer.0.description");
  const getSelectedItems = () =>
    (field.value || "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  const [suggestions, setSuggestions] = useState<string[]>(() =>
    getAvailableDeliveryDescriptionSuggestions(getSelectedItems())
  );
  const [isRefreshingSuggestions, setIsRefreshingSuggestions] = useState(false);
  const descriptionLength = (field.value || "").trim().length;
  const isFieldError = meta.touched && typeof meta?.error === "string";
  const shouldWarnLength = descriptionLength > 0 && descriptionLength < 3;

  const appendSuggestion = (suggestion: string) => {
    const currentValue = (field.value || "").trim();
    const parts = getSelectedItems();
    const normalizedParts = new Set(parts.map((item) => item.toLowerCase()));

    if (normalizedParts.has(suggestion.toLowerCase())) return;

    const nextValue = [...parts, suggestion].join(", ");
    if (nextValue.length > 100) return;
    helpers.setTouched(true);
    helpers.setValue(nextValue);
    setIsRefreshingSuggestions(true);
    window.setTimeout(() => {
      setSuggestions(getAvailableDeliveryDescriptionSuggestions([...parts, suggestion]));
      setIsRefreshingSuggestions(false);
    }, 140);
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="relative">
        <MyInput
          name="itemsCustomer.0.description"
          inputType="text-area"
          placeholder="Type items and use quick picks below"
          autoSize={{ minRows: 2, maxRows: 2 }}
          isRequired
          maxLength={100}
          hideErrorState
          className="bg-transparent !pr-14 !pb-6"
        />
        <div
          className={`pointer-events-none absolute bottom-1.5 right-2.5 text-[10px] leading-none ${
            shouldWarnLength || isFieldError ? "text-red-500" : "text-ash-500"
          }`}
        >
          {descriptionLength}/100
        </div>
      </div>
      <div
        className={`flex gap-1.5 overflow-x-auto whitespace-nowrap pb-1 hide-scrollbar transition-all duration-200 ${
          isRefreshingSuggestions ? "translate-y-0.5 opacity-50" : "translate-y-0 opacity-100"
        }`}
      >
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => appendSuggestion(suggestion)}
            className="shrink-0 rounded-full border border-ash-200 bg-ash-50 px-2.5 py-0.5 text-[11px] font-medium text-primary transition hover:bg-ash-100"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}

export function ConsigneeForm({ country }: { country?: CountryType }) {
  return (
    <div className={"flex flex-col gap-2"}>
      <MyInput name={`consignee.name`} isRequired placeholder={"eg: John Doe"} label={"Name"} />
      <MyInput name={`consignee.email`} placeholder={"eg: john@gmail.com"} label={"Email"} />
      <div className={"grid grid-cols-2 items-start gap-2"}>
        <MyInput
          name={`consignee.phone`}
          isRequired
          phoneCountry={country}
          inputType={"phone"}
          placeholder={"Enter phone"}
          label={"Phone"}
        />
        <MyInput
          inputType={"phone"}
          phoneCountry={country}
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
          <MyInput name={`consignee.address.county`} placeholder={"Enter state"} label={"State"} />{" "}
          <MyInput
            name={`consignee.address.postalCode`}
            placeholder={"Enter postal code"}
            label={"Postal code"}
          />
        </div>
      </div>
    </div>
  );
}

export function ShipperForm({ country }: { country?: CountryType }) {
  return (
    <div className={" flex flex-col gap-2"}>
      <MyInput name={`shipper.name`} isRequired placeholder={"eg: John Doe"} label={"Name"} />{" "}
      <MyInput name={`shipper.email`} placeholder={"eg: shipper@gmail.com"} label={"Email"} />
      <MyInput
        name={`shipper.phone`}
        isRequired
        phoneCountry={country}
        inputType={"phone"}
        placeholder={"Enter phone"}
        label={"Contact"}
      />
      <MyInput
        name={`shipper.address`}
        isRequired
        placeholder={"Enter address"}
        label={"Address"}
      />
      <MyInput name={`shipper.landmark`} placeholder={"Enter landmark"} label={"Landmark"} />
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
      <MyInput name={"name"} isRequired label={"Name"} placeholder={"Enter name"} />
      <MyInput name={"email"} label={"Email"} placeholder={"Enter email"} />
      <MyInput
        name={"phone"}
        isRequired
        inputType={"phone"}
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

export function PackageBulkForm({
  fieldName = "itemsVendor",
  isEdit,
}: {
  fieldName: string;
  isEdit?: boolean;
}) {
  const { values } = useFormikContext<IUserPackageOrderPayload>();

  const stats = useMemo(() => {
    let totalVolWeight = 0,
      totalWeight = 0,
      totalChargeableWeight = 0;
    values?.[fieldName]?.forEach((e) => {
      totalWeight += Number(e?.weight);
      totalVolWeight += calcVolumetricWeight(e?.length, e?.breadth, e?.height);
      totalChargeableWeight += Math.max(
        calcVolumetricWeight(e?.length, e?.breadth, e?.height),
        Number(e?.weight)
      );
    });

    return {
      totalVolWeight: totalVolWeight?.toFixed(2),
      totalWeight: totalWeight?.toFixed(2),
      totalChargeableWeight: totalChargeableWeight?.toFixed(2),
    };
  }, [values?.[fieldName]]);

  return (
    <FieldArray
      name={fieldName}
      render={({ push, remove, insert }) => {
        return (
          <div className={"flex flex-col gap-4 p-4 bg-white rounded-3xl"}>
            <div className={"flex items-center justify-between"}>
              <span className={"font-semibold text-base"}>Parcels</span>
              <div className={"flex sm:items-center items-start  gap-2 justify-between"}>
                <div className={"flex items-center sm:gap-5 gap-x-5 gap-y-2 flex-wrap"}>
                  <div className={"flex items-center gap-2 text-xs "}>
                    <span>Total weight:</span>
                    <span className={"bg-gray-100 text-black p-1 px-2 rounded-sm"}>
                      {stats?.totalWeight || 0} kg.
                    </span>
                  </div>

                  <>
                    <div className={"flex items-center gap-2 text-xs "}>
                      <span>Volumetric weight:</span>
                      <span className={"bg-gray-100 text-black p-1 px-2 rounded-sm"}>
                        {stats?.totalVolWeight || 0} kg.
                      </span>
                    </div>
                    <div className={"flex items-center gap-2 text-xs "}>
                      <span>Total chargeable weight:</span>
                      <span className={"bg-gray-100 text-black p-1 px-2 rounded-sm"}>
                        {stats?.totalChargeableWeight || 0} kg.
                      </span>
                    </div>
                  </>
                </div>
              </div>
            </div>
            <div className={`overflow-x-scroll ${isEdit ? "h-[450px]" : "h-[200px]"}`}>
              <VendorPackageTable insert={insert} remove={remove} />
            </div>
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
                      PackageItemsValues({
                        serialNumber: 1,
                      })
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

const VendorPackageTable = ({ insert, remove }) => {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  const {
    options: { commodity },
  } = useContext(OptionContext);
  const Headers = [
    "S.N.",
    "Description",
    "Commodity",
    "L (cm.)",
    "B (cm.)",
    "H (cm.)",
    "WT.",
    // "Vol. WT.",
    // "Chargeable WT.",
    "Actions",
  ];
  const MAX_DIMENSION = 400; // in cm
  const MAX_WEIGHT = 3000; // in kg
  const commodityOptions = useMemo(
    () => getCommodityOptions(commodity) as CommodityOption[],
    [commodity]
  );
  const commodityOptionValues = useMemo(
    () => new Set(commodityOptions.map((item) => item.value)),
    [commodityOptions]
  );

  return useMemo(() => {
    return (
      <MyVirtualizeTable
        data={values?.itemsVendor}
        headers={Headers}
        tableRows={(index) => {
          const record = values?.itemsVendor[index];
          return (
            <>
              <td>{record?.serialNumber || index + 1}.</td>
              <td className={"min-w-[300px]"}>
                <MyInput
                  placeholder={
                    "Contents of Parcel: Clothing, dried meat, and other miscellaneous items."
                  }
                  inputSize={"large"}
                  name={`itemsVendor.${index}.description`}
                />
              </td>
              <td className={"min-w-[200px]"}>
                <VendorCommoditySelect
                  index={index}
                  commodityOptions={commodityOptions}
                  commodityOptionValues={commodityOptionValues}
                />
              </td>
              <td className={"min-w-[100px]"}>
                <MyInput
                  inputSize={"large"}
                  inputType={"number"}
                  name={`itemsVendor.${index}.length`}
                  placeholder={"0.00"}
                  max={MAX_DIMENSION}
                />
              </td>
              <td className={"min-w-[100px]"}>
                <MyInput
                  inputSize={"large"}
                  inputType={"number"}
                  name={`itemsVendor.${index}.breadth`}
                  placeholder={"0.00"}
                  max={MAX_DIMENSION}
                />
              </td>
              <td className={"min-w-[100px]"}>
                <MyInput
                  inputSize={"large"}
                  inputType={"number"}
                  name={`itemsVendor.${index}.height`}
                  placeholder={"0.00"}
                  max={MAX_DIMENSION}
                />
              </td>
              <td className={"min-w-[100px]"}>
                <MyInput
                  inputSize={"large"}
                  name={`itemsVendor.${index}.weight`}
                  inputType={"number"}
                  placeholder={"0.00"}
                  max={MAX_WEIGHT}
                />
              </td>
              {/*<td className={"min-w-[100px]"}>*/}
              {/*  {calcVolumetricWeight(*/}
              {/*    record?.length,*/}
              {/*    record?.breadth,*/}
              {/*    record?.height,*/}
              {/*  )}{" "}*/}
              {/*  KG.*/}
              {/*</td>*/}
              {/*<td className={"min-w-[100px]"}>*/}
              {/*  {Math.max(*/}
              {/*    calcVolumetricWeight(*/}
              {/*      record?.length,*/}
              {/*      record?.breadth,*/}
              {/*      record?.height,*/}
              {/*    ),*/}
              {/*    record.weight,*/}
              {/*  ) || 0}{" "}*/}
              {/*  KG.*/}
              {/*</td>*/}
              <td>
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
                        PackageItemsValues({
                          serialNumber: values?.itemsVendor?.length + 1,
                        })
                      )
                    }
                  />
                </div>
              </td>
            </>
          );
        }}
      />
    );
  }, [values?.itemsVendor?.length, commodityOptions, commodityOptionValues]);
};

export function InvoiceForm() {
  const { values, setFieldValue } = useFormikContext<IUserPackageOrderPayload>();
  const {
    options: { commodity },
  } = useContext(OptionContext);
  const commodityMap = useMemo(() => new Map(commodity?.map((c) => [c._id, c.name])), [commodity]);
  const copyPackageItems = async () => {
    let count = 1;
    const newInvoiceItems: IPackageInvoiceItem[] =
      values?.itemsVendor?.flatMap((item) => {
        const mappedCommodityLabels =
          item?.commodity
            ?.map((commodityItem) =>
              typeof commodityItem === "string"
                ? commodityMap.get(commodityItem) ?? commodityItem
                : commodityItem?.name
            )
            .filter(Boolean) || [];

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
    let totalAmount = 0,
      totalWeight = 0,
      totalQuantity = 0;

    values?.invoice?.items?.forEach((e) => {
      totalWeight += (e?.unitWeight || 0) * (e?.quantity || 0);
      totalAmount += (e?.unitRate || 0) * (e?.quantity || 0);
      totalQuantity += Number(e?.quantity) || 0;
    });

    return {
      totalAmount,
      totalWeight,
      totalQuantity,
    };
  })();

  const Details = {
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
          {Object.keys(Details)?.map((key) => {
            return (
              <div key={key} className={"flex items-center gap-2 text-xs "}>
                <span>{key}</span>
                <span className={"bg-gray-100 text-black p-1 px-2 rounded-sm"}>
                  {Details?.[key]}
                </span>
              </div>
            );
          })}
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

const InvoiceItemTable = ({ remove, insert }) => {
  const { values, setFieldValue } = useFormikContext<IUserPackageOrderPayload>();

  const Headers = [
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
  return useMemo(() => {
    return (
      <MyVirtualizeTable
        data={values?.invoice?.items}
        headers={Headers}
        tableRows={(index) => {
          const item = values?.invoice?.items?.[index];

          const serialNumber = getSerialNumberByPackage({
            items: values?.invoice.items,
            currentIndex: index,
            packageNumber: item?.packageNumber,
          });
          // const record = values?.invoice?.items?.[index];
          return (
            <>
              <td>
                <MyInput
                  placeholder={"Package"}
                  options={values?.itemsVendor?.map((e) => ({
                    label: e?.serialNumber,
                    value: e?.serialNumber,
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
              {/*<td className={"min-w-[100px] p-2"}>*/}
              {/*  {record?.unitWeight * record?.quantity || "N/A"}*/}
              {/*</td>*/}
              <td className={"min-w-[100px]"}>
                <MyInput
                  placeholder={"0.00"}
                  inputSize={"large"}
                  inputType={"number"}
                  name={`invoice.items.${index}.unitRate`}
                />
              </td>
              {/*<td className={"min-w-[100px] p-2"}>*/}
              {/*  {values?.invoice?.currency || ""}*/}
              {/*  {record?.unitRate * record?.quantity || 0}*/}
              {/*</td>*/}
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
      />
    );
  }, [values?.invoice?.items?.length, packageNumbersKey, vendorSerialKey]);
};

export function ManageConsigneeDetails() {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  const isFilled = values?.consignee?.name;
  const [isOpen, setOpen] = useState(false);
  const EditIcon = getIconsHandler(AppIconType.EDIT);
  const consigneeDetails = values?.consignee;

  const onSubmit = async () => {
    try {
      await ConsigneeValidationSchema.validate(
        { consignee: consigneeDetails },
        {
          abortEarly: false,
        }
      );
      setOpen(false);
    } catch (err) {}
  };
  const filledReceiverDetails =
    values?.consignee?.name &&
    values?.consignee?.phone &&
    values?.consignee?.address?.street &&
    values?.consignee?.address?.city;
  return (
    <>
      {isFilled ? (
        <div className={"flex flex-col bg-ash-100 p-2 rounded-md text-sm text-gray-500"}>
          <div className={"flex items-center justify-between"}>
            <span className={"text-black text-[16px]"}>{values?.consignee?.name}</span>
            <EditIcon className={"cursor-pointer "} onClick={() => setOpen(true)} />
          </div>
          <span>{consigneeDetails?.email}</span>
          <span>
            {getPhoneWithCountryCode(consigneeDetails?.phone, values?.destinationCountry)}
            {getPhoneWithCountryCode(consigneeDetails?.secondaryPhone, values?.destinationCountry)}
          </span>
          <span>{getAddressHandler(consigneeDetails?.address)}</span>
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
            <ConsigneeForm country={values?.destinationCountry} />
            <MyButton disabled={!filledReceiverDetails} name={"Submit"} onClick={onSubmit} />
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
      await ShipperValidationSchema.validate(
        { shipper: details },
        {
          abortEarly: false,
        }
      );
      setOpen(false);
    } catch (err) {}
  };
  return (
    <>
      {isFilled ? (
        <div className={"flex flex-col bg-ash-100 p-2 rounded-md text-sm text-gray-500"}>
          <div className={"flex items-center justify-between "}>
            <span className={"text-black text-[16px]"}>{details?.name}</span>
            <EditIcon className={"cursor-pointer text-sm"} onClick={() => setOpen(true)} />
          </div>
          <span>{details?.email}</span>
          <span>{getPhoneWithCountryCode(details?.phone, values?.sourceCountry)}</span>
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
            <ShipperForm country={values?.sourceCountry} />
            <MyButton name={"Submit"} color={"default"} onClick={onSubmit} />
          </div>
        </MyModal>
      )}
    </>
  );
}

export const SourceDestinationCountryForm = ({
  onlyCountry,
  hideLabel,
  isDeliveryTypeOptional,
  isFIT,
}: {
  onlyCountry?: boolean;
  hideLabel?: boolean;
  isDeliveryTypeOptional?: boolean;
  isFIT?: boolean;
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
    const selectedSourceCountry = values?.sourceCountry;
    if (isFIT) {
      return Object.values(CountryType || {}).filter((c) => c !== selectedSourceCountry);
    }
    return (courierCountry?.[selectedSourceCountry] || []).filter(
      (c) => c !== selectedSourceCountry
    );
  }, [isFIT, isCourierCountryLoading, courierCountry, values?.sourceCountry]);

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
      await getDeliveryTypeHandler(values?.sourceCountry, values?.destinationCountry);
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
          label: capitalizeFirstLetter(e),
        }))}
        allowClear={false}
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
          label: capitalizeFirstLetter(e),
        }))}
        allowClear={false}
      />
      {(!onlyCountry || isFIT) && (
        <MyInput
          inputSize={"large"}
          label={!hideLabel && "Delivery type"}
          name={"deliveryType"}
          inputType={"select"}
          isRequired={!isDeliveryTypeOptional}
          placeholder={"Delivery type"}
          options={getDeliveryTypeOptions(deliveryTypes?.docs)}
        />
      )}
    </>
  );
};

export const FITReceiptDetails = ({ isEdit }: { isEdit?: boolean }) => {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  const [freightCharge, setFreightCharge] = useState<Partial<IFreightCharge>>({});
  const DownIcon = getIconsHandler(AppIconType.DOWN);
  const [showReceipt, setReceipt] = useState(false);
  const { currentVendorId } = useAuthorization();
  const { getBillDetailsHandler } = useContext(OrderContext);

  const totalWeight = useMemo(() => {
    return calculatePackageWeight(values?.itemsVendor);
  }, [values?.itemsVendor]);

  const showReceiptForEdit = isEdit ? true : showReceipt;
  useEffect(() => {
    if (!showReceiptForEdit) return;
    // create FIT & no delivery type with zero rate
    if (!values?.deliveryType) {
      setFreightCharge({
        baseCharge: 0,
        freightCharge: 0,
        orderAmount: 0,
      });
      return;
    }

    (async () => {
      const data = await getBillDetailsHandler({
        vendor: currentVendorId || values?.vendor,
        deliveryType: values?.deliveryType,
        sourceCountry: values?.sourceCountry,
        destinationCountry: values?.destinationCountry,
        weight: totalWeight?.chargeableWeight,
        totalPackages: values?.itemsVendor?.length,
      });
      setFreightCharge(data);
    })();
  }, [values?.deliveryType, totalWeight, showReceiptForEdit]);

  return (
    <>
      {!isEdit && (
        <div
          className={"flex items-center gap-2 cursor-pointer text-black text-sm select-none"}
          onClick={() => setReceipt((e) => !e)}
        >
          <DownIcon />
          <span>View receipt</span>
        </div>
      )}
      {showReceiptForEdit && (
        <div className={`bg-white rounded-3xl p-4 flex flex-col gap-4`}>
          <div className={"font-semibold text-base"}>Receipt</div>
          <BillingAmountDetails charge={freightCharge} additionalCharge={values?.charges} />
        </div>
      )}
    </>
  );
};
export const ExtraChargesForm = () => {
  const { values } = useFormikContext<IUserPackageOrderPayload>();

  return (
    <>
      <FieldArray
        name={"charges"}
        render={({ push, remove, insert }) => {
          const TableColumns: ITableColumns<IPackageInvoiceItem>[] = [
            {
              title: "Title",
              render: (values, record, index) => {
                return (
                  <MyInput
                    inputSize={"large"}
                    name={`charges.${index}.title`}
                    isRequired
                    placeholder={"Enter title"}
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
                      placeholder={"Enter description"}
                      inputSize={"large"}
                      name={`charges.${index}.description`}
                    />
                  </div>
                );
              },
            },
            {
              title: "Amount",
              ellipsis: true,
              render: (values, record, index) => {
                return (
                  <div className={""}>
                    <MyInput
                      placeholder={"0.00"}
                      inputType={"number"}
                      inputSize={"large"}
                      name={`charges.${index}.amount`}
                    />
                  </div>
                );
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
                      onClick={() => insert(index + 1, ChargesValues())}
                    />
                  </div>
                );
              },
            },
          ];
          if (values?.charges?.length < 1) {
            return (
              <div>
                <MyButton
                  color={"blue"}
                  variant={"filled"}
                  size={"middle"}
                  name={"Additional Charges"}
                  iconType={AppIconType.ADD}
                  onClick={() => push(ChargesValues())}
                />
              </div>
            );
          }
          return (
            <div className={`bg-white rounded-3xl p-4 flex flex-col gap-4`}>
              <div className={"font-semibold text-base"}>Additional Charges</div>
              <div className={"flex flex-col gap-2"}>
                <MyTable columns={TableColumns} data={values?.charges} />
              </div>
            </div>
          );
        }}
      />
    </>
  );
};

export const ApplyCouponForm = ({
  details,
  activityId,
}: {
  details: IOrder;
  activityId: string;
}) => {
  const DiscountIcon = getIconsHandler(AppIconType.DISCOUNT);
  const CloseIcon = getIconsHandler(AppIconType.CLOSE);
  const {
    options: { coupons },
  } = useContext(OptionContext);
  const { applyCouponHandler, getDetailsHandler, revokeCouponHandler } =
    useContext(ActivityContext);
  const { isUser } = useAuthorization();
  const onSubmit = async (values: any) => {
    if (!values?.coupon) return;
    await applyCouponHandler(activityId, values?.coupon, {
      onSuccess: async () => {
        await getDetailsHandler(activityId);
      },
    });
  };
  const onRevokeHandler = async () => {
    await revokeCouponHandler(activityId, {
      onSuccess: async () => {
        await getDetailsHandler(activityId);
      },
    });
  };
  if (details?.payment?.appliedCouponId?.code) {
    return (
      <div className={"flex items-center justify-between p-4 rounded-3xl bg-white"}>
        <div className={"flex items-center gap-1"}>
          <DiscountIcon className={"text-2xl text-success"} />
          <span className={"text-sm"}>Coupon applied</span>
        </div>
        <div className={"flex items-center gap-2"}>
          <span className={"uppercase text-sm font-medium"}>
            {details?.payment?.appliedCouponId?.code}
          </span>
          {isUser && (
            <CloseIcon
              onClick={() => onRevokeHandler()}
              className={"cursor-pointer text-gray-500"}
            />
          )}
        </div>
      </div>
    );
  }
  if (!isUser || details?.payment?.hasPaid || details?.status === PackageStatusEnum.CANCELLED) {
    return <></>;
  }

  // filter applicable coupon
  const applicableCoupon = coupons?.filter(
    (coupon) =>
      coupon?.service === details?.vendor?.service &&
      (coupon?.forAllVendorUnderService ||
        coupon?.vendor?.some((e) => e?._id === details?.vendor?._id))
  );

  return (
    <Formik initialValues={{ coupon: "" }} onSubmit={onSubmit}>
      {({ setFieldValue, handleSubmit }) => {
        const onSelectCoupon = async (code: string) => {
          await setFieldValue("coupon", code);
          handleSubmit();
        };
        return (
          <Form className={"flex flex-col gap-2 bg-white p-4 rounded-3xl w-full"}>
            <span className={"text-base font-semibold"}>Apply Promo</span>
            <div className={"bg-white grid grid-cols-[auto_80px] gap-2"}>
              <MyInput name={"coupon"} placeholder={"Coupon code"} />
              <MyButton
                htmlType={"submit"}
                type={"default"}
                color={"default"}
                name={"Apply"}
                variant={"solid"}
              />
            </div>
            <div className={"flex items-center flex-wrap gap-2  w-full"}>
              {applicableCoupon?.map((e) => {
                return (
                  <div
                    onClick={() => onSelectCoupon(e?.code)}
                    key={e?._id}
                    className={
                      "flex flex-col text-xs min-w-[200px] bg-ash-50 rounded-md p-1 px-2 cursor-pointer"
                    }
                  >
                    <div className={"flex items-center gap-2"}>
                      <div className={"w-3 h-3  border-2 border-gray-500 rounded-full"}></div>
                      <span className={"uppercase text-sm font-medium"}>{e?.code}</span>
                    </div>
                    <span className={"text-ash-400"}>
                      {[
                        e?.discountType == CouponDiscountTypeEnum.FLAT && "Rs.",
                        e?.discount,
                        e?.discountType == CouponDiscountTypeEnum.PERCENTAGE && "%",
                        "discount",
                        e?.condition?.minimumSpendCondition > 0 &&
                          `for minimum order of Rs.${e?.condition?.minimumSpendCondition}`,
                      ]
                        ?.filter((e) => e)
                        ?.join(" ")}
                    </span>
                    <span className={"text-ash-400"}>
                      Valid till {moment(e?.validUntil).format("MMM DD, YYYY")}
                    </span>
                  </div>
                );
              })}
            </div>
          </Form>
        );
      }}
    </Formik>
  );
};
