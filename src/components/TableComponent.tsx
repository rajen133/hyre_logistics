import React from "react";
import { ITableColumns } from "interfaces";
import { Table } from "antd";
interface IProps {
  columns: ITableColumns<any>[];
  data: any[];
}
function TableComponent({ columns, data }: IProps) {
  return (
    <div>
      <Table columns={columns} dataSource={data} />
    </div>
  );
}

export default TableComponent;
