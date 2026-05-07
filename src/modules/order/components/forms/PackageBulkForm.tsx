import React, { useContext, useEffect, useMemo } from "react";
import { FieldArray, useField, useFormikContext } from "formik";
import { Select } from "antd";

import { MyButton, MyInput, MyVirtualizeTable } from "components";
import { AppIconType, ICommodity, IUserPackageOrderPayload } from "interfaces";
import { calcVolumetricWeight, formatWeight, getCommodityOptions } from "utils";
import { OptionContext } from "context";

import { PackageItemsValues } from "../../formikValues";

type CommodityOption = {
  label: string;
  value: string;
};

type PackageItemFormValue = ReturnType<typeof PackageItemsValues>;

type PackageTableActions = {
  insert: (index: number, value: PackageItemFormValue) => void;
  remove: (index: number) => void;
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

        values.forEach((value) => {
          const trimmedValue = value?.trim();
          if (!trimmedValue) return;
          if (commodityOptionValues.has(trimmedValue) || rowCommodityIDSet.has(trimmedValue)) {
            commodityIDs.push(trimmedValue);
          } else {
            customCommodity.push(trimmedValue);
          }
        });

        void commodityHelpers.setValue(Array.from(new Set(commodityIDs)));
        void customCommodityHelpers.setValue(Array.from(new Set(customCommodity)));
      }}
    />
  );
};

const VendorPackageTable = ({
  insert,
  remove,
  isPriceFieldsLocked,
}: PackageTableActions & {
  isPriceFieldsLocked?: boolean;
}) => {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  const {
    handlers: { getCommodityOptions: fetchCommodityOptions },
    options: { commodity },
  } = useContext(OptionContext);

  useEffect(() => {
    if (commodity?.length) return;
    void fetchCommodityOptions();
  }, [commodity?.length, fetchCommodityOptions]);

  const headers = [
    "S.N.",
    "Description",
    "Commodity",
    "L (cm.)",
    "B (cm.)",
    "H (cm.)",
    "WT.",
    "Actions",
  ];
  const maxDimension = 400;
  const maxWeight = 3000;
  const commodityOptions = useMemo(
    () => getCommodityOptions(commodity) as CommodityOption[],
    [commodity]
  );
  const commodityOptionValues = useMemo(
    () => new Set(commodityOptions.map((item) => item.value)),
    [commodityOptions]
  );

  return (
    <MyVirtualizeTable
      data={values?.itemsVendor}
      headers={headers}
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
                max={maxDimension}
                disabled={isPriceFieldsLocked}
              />
            </td>
            <td className={"min-w-[100px]"}>
              <MyInput
                inputSize={"large"}
                inputType={"number"}
                name={`itemsVendor.${index}.breadth`}
                placeholder={"0.00"}
                max={maxDimension}
                disabled={isPriceFieldsLocked}
              />
            </td>
            <td className={"min-w-[100px]"}>
              <MyInput
                inputSize={"large"}
                inputType={"number"}
                name={`itemsVendor.${index}.height`}
                placeholder={"0.00"}
                max={maxDimension}
                disabled={isPriceFieldsLocked}
              />
            </td>
            <td className={"min-w-[100px]"}>
              <MyInput
                inputSize={"large"}
                name={`itemsVendor.${index}.weight`}
                inputType={"number"}
                placeholder={"0.00"}
                max={maxWeight}
                disabled={isPriceFieldsLocked}
              />
            </td>
            <td>
              <div className={"flex items-center gap-2"}>
                <MyButton
                  size={"small"}
                  variant={"outlined"}
                  color={"red"}
                  iconType={AppIconType.DELETE}
                  disabled={isPriceFieldsLocked}
                  onClick={() => remove(index)}
                />
                <MyButton
                  size={"small"}
                  variant={"outlined"}
                  color={"blue"}
                  iconType={AppIconType.ADD}
                  disabled={isPriceFieldsLocked}
                  onClick={() =>
                    insert(
                      index + 1,
                      PackageItemsValues({
                        serialNumber: (values?.itemsVendor?.length || 0) + 1,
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
};

export function PackageBulkForm({
  fieldName = "itemsVendor",
  isEdit,
  isPriceFieldsLocked,
}: {
  fieldName?: "itemsVendor";
  isEdit?: boolean;
  isPriceFieldsLocked?: boolean;
}) {
  const { values } = useFormikContext<IUserPackageOrderPayload>();
  const packageItems = values?.itemsVendor;

  const stats = useMemo(() => {
    const items = packageItems || [];
    let totalVolWeight = 0;
    let totalWeight = 0;
    let totalChargeableWeight = 0;

    items.forEach((item) => {
      totalWeight += Number(item?.weight);
      totalVolWeight += calcVolumetricWeight(item?.length, item?.breadth, item?.height);
      totalChargeableWeight += Math.max(
        calcVolumetricWeight(item?.length, item?.breadth, item?.height),
        Number(item?.weight)
      );
    });

    return {
      totalVolWeight,
      totalWeight,
      totalChargeableWeight,
    };
  }, [packageItems]);

  return (
    <FieldArray
      name={fieldName}
      render={({ push, remove, insert }) => (
        <div className={"flex flex-col gap-4 p-4 bg-white rounded-3xl"}>
          <div className={"flex items-center justify-between"}>
            <span className={"font-semibold text-base"}>Parcels</span>
            <div className={"flex sm:items-center items-start  gap-2 justify-between"}>
              <div className={"flex items-center sm:gap-5 gap-x-5 gap-y-2 flex-wrap"}>
                <div className={"flex items-center gap-2 text-xs "}>
                  <span>Total weight:</span>
                  <span className={"bg-gray-100 text-black p-1 px-2 rounded-sm"}>
                    {formatWeight(stats?.totalWeight)} kg.
                  </span>
                </div>
                <div className={"flex items-center gap-2 text-xs "}>
                  <span>Volumetric weight:</span>
                  <span className={"bg-gray-100 text-black p-1 px-2 rounded-sm"}>
                    {formatWeight(stats?.totalVolWeight)} kg.
                  </span>
                </div>
                <div className={"flex items-center gap-2 text-xs "}>
                  <span>Total chargeable weight:</span>
                  <span className={"bg-gray-100 text-black p-1 px-2 rounded-sm"}>
                    {formatWeight(stats?.totalChargeableWeight)} kg.
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className={`overflow-x-scroll ${isEdit ? "h-[450px]" : "h-[200px]"}`}>
            <VendorPackageTable
              insert={insert}
              remove={remove}
              isPriceFieldsLocked={isPriceFieldsLocked}
            />
          </div>
          {!packageItems?.length && (
            <div>
              <MyButton
                color={"blue"}
                variant={"outlined"}
                size={"middle"}
                name={"Add"}
                iconType={AppIconType.ADD}
                disabled={isPriceFieldsLocked}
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
      )}
    />
  );
}
