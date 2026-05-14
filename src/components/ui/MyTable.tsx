import React, { useMemo } from "react";
import { ITableColumns } from "interfaces";
import { Pagination, Table } from "antd";
import { PAGE_SIZE, PAGE_SIZE_OPTIONS } from "constant";
import { getSerialNumber } from "utils";
interface IProps {
  columns: ITableColumns<any>[];
  data: any[];
  virtual?: boolean;
  scrollY?: number;
  isLoading?: boolean;
  hideHeader?: boolean;
  showSerialNumber?: boolean;
  onRowClickHandler?: (data: any, index: number) => void;
  pagination?: {
    currentPage: number;
    totalDocs: number;
    pageSize?: number;
    pageSizeOptions?: number[];
    showSizeChanger?: boolean;
    onChange: (page: number, pageSize: number) => void;
  };
}
function MyTable({
  columns,
  data,
  virtual,
  scrollY,
  isLoading,
  onRowClickHandler,
  hideHeader,
  showSerialNumber,
  pagination,
}: IProps) {
  const columnsWithSerialNumber = useMemo(() => {
    if (!showSerialNumber) return columns;
    return [
      {
        title: "S.N.",
        key: "serialNumber",
        width: 80,
        render: (_value: unknown, _record: unknown, index: number) =>
          getSerialNumber(index, pagination?.currentPage, pagination?.pageSize),
      },
      ...columns,
    ];
  }, [columns, pagination?.currentPage, pagination?.pageSize, showSerialNumber]);

  const onRowClick = (data: any, index: number): any => {
    typeof onRowClickHandler === "function" && onRowClickHandler(data, index);
  };
  return (
    <div className={"flex h-full min-h-0 flex-col overflow-hidden"}>
      <div className={"flex-1 min-h-0 overflow-auto"}>
        <Table
          virtual={virtual}
          rowHoverable
          rowClassName={() =>
            onRowClickHandler ? "group cursor-pointer transition-colors hover:bg-gray-50" : "group"
          }
          onRow={(data, index) => {
            return {
              onClick: () => onRowClick(data, index),
            };
          }}
          scroll={
            virtual || scrollY
              ? {
                  x: "max-content",
                  y: scrollY || 400,
                }
              : undefined
          }
          showHeader={!hideHeader}
          loading={isLoading}
          columns={columnsWithSerialNumber}
          dataSource={data}
          pagination={false}
        />
      </div>
      {pagination && (
        <div
          className={
            "mt-auto flex shrink-0 justify-end border-t border-gray-100 bg-white px-1 py-2 [&_.ant-select-selector]:cursor-pointer [&_.ant-select-selection-item]:cursor-pointer [&_.ant-pagination-options-size-changer]:cursor-pointer"
          }
        >
          <Pagination
            current={pagination?.currentPage}
            onChange={(page, pageSize) => {
              pagination?.onChange(page, pageSize);
            }}
            total={pagination?.totalDocs}
            pageSize={pagination?.pageSize || PAGE_SIZE}
            responsive={true}
            showSizeChanger={pagination?.showSizeChanger ?? true}
            pageSizeOptions={(pagination?.pageSizeOptions || PAGE_SIZE_OPTIONS).map(String)}
            showTotal={(total, range) => `${range[0]}-${range[1]} of ${total}`}
          />
        </div>
      )}
    </div>
  );
}

export default MyTable;
