import React from "react";
import { ITableColumns } from "interfaces";
import { Table } from "antd";
interface IProps {
  columns: ITableColumns<any>[];
  data: any[];
  isLoading?: boolean;
}
function MyTable({ columns, data, isLoading }: IProps) {
  return (
    <div>
      <Table
        pagination={false}
        loading={isLoading}
        columns={columns}
        dataSource={data}
      />
    </div>
  );
}

export default MyTable;
