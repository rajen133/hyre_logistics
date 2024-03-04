import React, { useContext } from "react";
import {
  BusinessPermissionEnum,
  TableColumnInterface,
  NotificationInterface,
} from "interfaces";
import { MyMoreOptionButton } from "components";

import { NotificationContext } from "../context";
import { useAuthorizationHook, useDateHook } from "hooks";

function NotificationTable(
  query: any,
): TableColumnInterface<NotificationInterface>[] {
  const {
    handlers: { getListsHandler, deleteHandler },
  } = useContext(NotificationContext);
  const { systemFormatDate } = useDateHook();
  const { checkHaveAccess } = useAuthorizationHook();
  const canDelete = checkHaveAccess(BusinessPermissionEnum.NOTIFICATION_DELETE);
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
      title: "Date",
      render(renderData) {
        return <span>{systemFormatDate(renderData?.date)}</span>;
      },
    },
    {
      title: "Description",
      render(renderData) {
        return <span>{renderData?.description}</span>;
      },
    },

    {
      title: "Action",
      render(renderData) {
        return (
          <MyMoreOptionButton
            options={[
              canDelete && {
                name: "Delete",
                handler() {
                  deleteHandler(renderData?.id, {
                    onSuccess(payload?: any): any {
                      getListsHandler(query);
                    },
                  });
                },
              },
            ]}
          />
        );
      },
    },
  ];
}

export default NotificationTable;
