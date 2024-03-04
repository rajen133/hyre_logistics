import React from "react";

import {
  BookInterface,
  BookQueryTypeEnum,
  TableColumnInterface,
} from "interfaces";
import { useDateHook } from "hooks";

function MyBookListColumns(
  type?: BookQueryTypeEnum,
): TableColumnInterface<BookInterface>[] {
  const { systemFormatDate } = useDateHook();
  const isBorrower = type === BookQueryTypeEnum.BORROWER;

  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Name",
      render(renderData) {
        return <span>{renderData?.name}</span>;
      },
    },
    isBorrower
      ? {
          title: "Issued on",
          render(renderData) {
            return (
              <span>{systemFormatDate(renderData?.issued_on) || "-"}</span>
            );
          },
        }
      : {
          title: "Reserved on",
          render(renderData) {
            return (
              <span>{systemFormatDate(renderData?.reserved_on) || "-"}</span>
            );
          },
        },
    {
      title: "Expired on",
      render(renderData) {
        return (
          <span>
            {systemFormatDate(
              isBorrower ? renderData?.expired_on : renderData?.reserved_till,
            ) || "-"}
          </span>
        );
      },
    },
    isBorrower && {
      title: "Returned on",
      render(renderData) {
        return <span>{systemFormatDate(renderData?.returned_on) || "-"}</span>;
      },
    },
    isBorrower && {
      title: "Fine",
      render(renderData) {
        return <span>{renderData?.fine || "-"}</span>;
      },
    },
  ];
}

export default MyBookListColumns;
