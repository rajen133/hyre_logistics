import React from "react";
import { HouseInterface, TableColumnInterface } from "interfaces";

function HouseTableColumns(): TableColumnInterface<HouseInterface>[] {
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

export default HouseTableColumns;
