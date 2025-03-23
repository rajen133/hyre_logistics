import React from "react";
import { ITableColumns } from "interfaces";
import { Table } from "antd";
interface IProps {
  columns: ITableColumns<any>[];
  data: any[];
  isLoading?: boolean;
  hideHeader?: boolean;
  onRowClickHandler?: (data: any, index: number) => void;
}
function MyTable({
  columns,
  data,
  isLoading,
  onRowClickHandler,
  hideHeader,
}: IProps) {
  const onRowClick = (data: any, index: number): any => {
    typeof onRowClickHandler === "function" && onRowClickHandler(data, index);
  };
  return (
    <div>
      <Table
        rowHoverable
        onRow={(data, index) => {
          return {
            onClick: () => onRowClick(data, index),
          };
        }}
        showHeader={!hideHeader}
        pagination={false}
        loading={isLoading}
        columns={columns}
        dataSource={data}
      />
    </div>
  );
}

export default MyTable;
