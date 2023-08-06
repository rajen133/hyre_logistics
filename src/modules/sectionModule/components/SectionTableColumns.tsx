import React from "react";
import { SectionInterface, TableColumnInterface } from "interfaces";

function SectionTableColumns(): TableColumnInterface<SectionInterface>[] {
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

export default SectionTableColumns;
