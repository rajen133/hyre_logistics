import React from "react";
import { TableColumnInterface, NotificationInterface } from "interfaces";

function MyNotificationTable(
  query: any,
): TableColumnInterface<NotificationInterface>[] {
  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Title",
      render(renderData) {
        return (
          <div className={"flex items-center gap-2"}>
            <span>{renderData?.title}</span>
          </div>
        );
      },
    },
    {
      title: "Description",
      render(renderData) {
        return <span>{renderData?.description}</span>;
      },
    },
  ];
}

export default MyNotificationTable;
