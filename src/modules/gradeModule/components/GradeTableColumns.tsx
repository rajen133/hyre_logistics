import React from "react";
import { GradeInterface, TableColumnInterface } from "interfaces";

function GradeTableColumns(): TableColumnInterface<GradeInterface>[] {
  return [
    {
      title: "#",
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
    {
      title: "Code",
      render(renderData) {
        return <span>{renderData?.code}</span>;
      },
    },
  ];
}

export default GradeTableColumns;
