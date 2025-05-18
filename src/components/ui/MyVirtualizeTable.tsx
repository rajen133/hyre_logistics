import React from "react";
import { TableVirtuoso } from "react-virtuoso";

interface IMyVirtualizeTableProps {
  data: any[];
  height?: number;
  headers: string[];
  tableRows: (index: number) => React.ReactNode;
}
function MyVirtualizeTable({
  headers,
  tableRows,
  data,
  height,
}: IMyVirtualizeTableProps) {
  return (
    <TableVirtuoso
      height={height || 200}
      totalCount={data?.length}
      data={data}
      components={{
        Table: ({ style, ...props }) => (
          <table {...props} style={{ ...style, width: "100%" }} />
        ),
        TableRow: ({ style, ...props }) => (
          <tr
            className={`virtualized_table_row`}
            {...props}
            style={{
              ...style,
            }}
          />
        ),
        TableHead: ({ style, ...props }) => (
          <thead
            {...props}
            className={" text-left text-[14px] bg-gray-100 p-2"}
            style={{
              ...style,
            }}
          />
        ),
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
