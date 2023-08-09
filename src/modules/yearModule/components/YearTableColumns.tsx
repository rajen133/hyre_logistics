import React from "react";
import { TableColumnInterface, YearInterface } from "interfaces";

function YearTableColumns(): TableColumnInterface<YearInterface>[] {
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
      title: "Type",
      render(renderData) {
        return <span>{renderData?.year_type?.name}</span>;
      },
    },
    {
      title: "Associated Class",
      render(renderData) {
        return <span>{renderData?.grade_id}</span>;
      },
    },
  ];
}

export default YearTableColumns;
