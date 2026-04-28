import React, { useMemo } from "react";
import { Empty, Table, Tag } from "antd";
import { useFormikContext } from "formik";
import { IOrder, IOrderItems } from "interfaces";
import { formatWeight } from "utils";

type ParcelViewRow = {
  key: string;
  serialNumber: number;
  description: string;
  commodity: string;
  length: number;
  breadth: number;
  height: number;
  weight: number;
  volumetricWeight: number;
  chargeableWeight: number;
};

const formatCommodity = (item: IOrderItems): string => {
  const commodity = (item?.commodity || [])
    .map((value) => (typeof value === "string" ? value : value?.name || value?._id))
    .filter(Boolean);
  const customCommodity = (item?.customCommodity || []).filter(Boolean);
  const merged = Array.from(new Set([...commodity, ...customCommodity]));
  return merged.join(", ") || "-";
};

function FitPackageViewForm() {
  const { values } = useFormikContext<IOrder>();
  const itemsVendor = useMemo(() => values?.itemsVendor ?? [], [values?.itemsVendor]);

  const packageWeight = useMemo(
    () =>
      itemsVendor.reduce(
        (acc, item) => {
          const weight = Number(item?.weight ?? 0);
          const volumetricWeight = Number(item?.volumetricWeight ?? 0);
          const chargeableWeight = Number(
            item?.chargeableWeight ?? Math.max(weight, volumetricWeight)
          );

          return {
            totalWeight: acc.totalWeight + weight,
            totalVolWeight: acc.totalVolWeight + volumetricWeight,
            chargeableWeight: acc.chargeableWeight + chargeableWeight,
          };
        },
        { totalWeight: 0, totalVolWeight: 0, chargeableWeight: 0 }
      ),
    [itemsVendor]
  );

  const parcelRows = useMemo<ParcelViewRow[]>(
    () =>
      itemsVendor.map((item, index) => ({
        key: item?._id || `${item?.serialNumber || index}_${index}`,
        serialNumber: item?.serialNumber || index + 1,
        description: item?.description || "-",
        commodity: formatCommodity(item),
        length: item?.length ?? 0,
        breadth: item?.breadth ?? 0,
        height: item?.height ?? 0,
        weight: item?.weight ?? 0,
        volumetricWeight: item?.volumetricWeight ?? 0,
        chargeableWeight:
          item?.chargeableWeight ?? Math.max(item?.weight ?? 0, item?.volumetricWeight ?? 0),
      })),
    [itemsVendor]
  );

  const parcelColumns = useMemo(
    () => [
      { title: "S.N.", dataIndex: "serialNumber", key: "serialNumber", width: 80 },
      { title: "Description", dataIndex: "description", key: "description", width: 220 },
      { title: "Commodity", dataIndex: "commodity", key: "commodity", width: 220 },
      { title: "L (cm.)", dataIndex: "length", key: "length", width: 100 },
      { title: "B (cm.)", dataIndex: "breadth", key: "breadth", width: 100 },
      { title: "H (cm.)", dataIndex: "height", key: "height", width: 100 },
      {
        title: "WT.",
        dataIndex: "weight",
        key: "weight",
        width: 100,
        render: (value: number) => formatWeight(value),
      },
      {
        title: "Vol. WT.",
        dataIndex: "volumetricWeight",
        key: "volumetricWeight",
        width: 120,
        render: (value: number) => formatWeight(value),
      },
      {
        title: "Chargeable WT.",
        dataIndex: "chargeableWeight",
        key: "chargeableWeight",
        width: 140,
        render: (value: number) => formatWeight(value),
      },
    ],
    []
  );

  return (
    <div className="flex flex-col gap-4 p-4 bg-white rounded-3xl">
      <div className="flex items-center justify-between">
        <span className="font-semibold text-base">Parcels</span>
        <div className="flex items-center sm:gap-5 gap-x-5 gap-y-2 flex-wrap text-xs">
          <div className="flex items-center gap-2">
            <span>Total weight:</span>
            <Tag className="!m-0" color="default">
              {formatWeight(packageWeight?.totalWeight)} kg.
            </Tag>
          </div>
          <div className="flex items-center gap-2">
            <span>Volumetric weight:</span>
            <Tag className="!m-0" color="default">
              {formatWeight(packageWeight?.totalVolWeight)} kg.
            </Tag>
          </div>
          <div className="flex items-center gap-2">
            <span>Total chargeable weight:</span>
            <Tag className="!m-0" color="default">
              {formatWeight(packageWeight?.chargeableWeight)} kg.
            </Tag>
          </div>
        </div>
      </div>

      {!itemsVendor.length ? (
        <Empty description="No parcel data available." className="py-8" />
      ) : (
        <Table
          size="small"
          rowKey="key"
          columns={parcelColumns}
          dataSource={parcelRows}
          pagination={false}
          scroll={{ x: 1100 }}
        />
      )}
    </div>
  );
}

export default FitPackageViewForm;
