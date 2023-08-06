import React from "react";
import { SubjectInterface, TableColumnInterface } from "interfaces";

function SubjectTableColumns(): TableColumnInterface<SubjectInterface>[] {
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
    {
      title: "Priority",
      render(renderData) {
        return <span>{renderData?.priority}</span>;
      },
    },
    {
      title: "Credit Hour",
      render(renderData) {
        return <span>{renderData?.credit_hour}</span>;
      },
    },
  ];
}

export default SubjectTableColumns;
