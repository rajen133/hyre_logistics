import React from "react";

import {
  BookInterface,
  BookQueryTypeEnum,
  TableColumnInterface,
} from "interfaces";
import { useDateHook } from "hooks";

function BookReportColumns(
  type?: BookQueryTypeEnum,
): TableColumnInterface<BookInterface>[] {
  const { systemFormatDate } = useDateHook();
  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Book Name",
      render(renderData) {
        return <span>{renderData?.name}</span>;
      },
    },
    {
      title: "Issued to",
      render(renderData) {
        return <span>{renderData?.issued_to}</span>;
      },
    },
    {
      title: "Issued on",
      render(renderData) {
        return <span>{systemFormatDate(renderData?.issued_on) || "-"}</span>;
      },
    },
    {
      title: "Expired on",
      render(renderData) {
        return <span>{systemFormatDate(renderData?.expired_on) || "-"}</span>;
      },
    },
    type === BookQueryTypeEnum.RETURN && {
      title: "Returned on",
      render(renderData) {
        return <span>{systemFormatDate(renderData?.returned_on) || "-"}</span>;
      },
    },
    type === BookQueryTypeEnum.RETURN && {
      title: "Fine",
      render(renderData) {
        return <span>{renderData?.fine || "-"}</span>;
      },
    },
  ];
}

export default BookReportColumns;
