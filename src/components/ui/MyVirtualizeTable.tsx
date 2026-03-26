import React from "react";
import { TableVirtuoso } from "react-virtuoso";

interface IMyVirtualizeTableProps {
  data: unknown[];
  height?: number;
  headers: string[];
  tableRows: (index: number) => React.ReactNode;
}

const TableComponent = ({ style, ...props }: React.ComponentProps<"table">) => (
  <table {...props} style={{ ...style, width: "100%" }} />
);

const TableRowComponent = ({ style, ...props }: React.ComponentProps<"tr">) => (
  <tr
    className={"virtualized_table_row"}
    {...props}
    style={{
      ...style,
    }}
  />
);

const TableHeadComponent = ({ style, ...props }: React.ComponentProps<"thead">) => (
  <thead
    {...props}
    className={" text-left text-[14px] bg-gray-100 p-2"}
    style={{
      ...style,
    }}
  />
);

function MyVirtualizeTable({ headers, tableRows, data, height }: IMyVirtualizeTableProps) {
  return (
    <TableVirtuoso
      height={height || 200}
      totalCount={data?.length}
      data={data}
      components={{
        Table: TableComponent,
        TableRow: TableRowComponent,
        TableHead: TableHeadComponent,
      }}
      fixedHeaderContent={() => (
        <>
          {headers
            ?.filter((e) => e)
            ?.map((title, key) => {
              return (
                <th className={"p-2 py-4"} key={key}>
                  {title}
                </th>
              );
            })}
        </>
      )}
      itemContent={tableRows}
    />
  );
}

export default MyVirtualizeTable;
