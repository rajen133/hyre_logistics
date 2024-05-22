import React from "react";
import { TableVirtuoso, ItemContent } from "react-virtuoso";

interface PropsInterface {
  height: number | string;
  totalCount: number;
  headers: string[];
  itemContent: ItemContent<any, any>; // data, context
}
function VirtualTableComponent({
  height,
  totalCount,
  headers,
  itemContent,
}: PropsInterface) {
  return (
    <TableVirtuoso
      style={{ height: height }}
      components={{
        Table: ({ style, ...props }) => (
          <table {...props} style={{ ...style, width: "100%" }} />
        ),
        TableRow: ({ style, ...props }) => (
          <tr
            {...props}
            className={"table_row"}
            style={{
              ...style,
            }}
          />
        ),
        TableHead: ({ style, ...props }) => (
          <thead
            {...props}
            className={"table_head text-left text-[14px]"}
            style={{
              ...style,
            }}
          />
        ),
      }}
      totalCount={totalCount}
      fixedHeaderContent={() => (
        <>
          {headers?.map((e, key) => {
            return <th key={key}>{e}</th>;
          })}
        </>
      )}
      itemContent={itemContent}
    />
  );
}

export default VirtualTableComponent;
