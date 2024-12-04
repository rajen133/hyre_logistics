import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";

import {
  BusinessPermissionEnum,
  RoomInterface,
  TableColumnInterface,
} from "interfaces";
import { MyMoreOptionButton } from "components";
import { PageLinks } from "routes";

import { RoomDataContext } from "../context";
import { useAuthorizationHook } from "hooks";

function RoomColumns(query): TableColumnInterface<RoomInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(RoomDataContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const canDelete = checkHaveAccess(BusinessPermissionEnum.ROOM_DELETE);
  const canUpdate = checkHaveAccess(BusinessPermissionEnum.ROOM_UPDATE);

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
    {
      title: "Action",
      render(renderData) {
        return (
          <MyMoreOptionButton
            options={[
              canUpdate && {
                name: "Edit",
                handler() {
                  navigate(PageLinks.room.edit(renderData?.id));
                },
              },
              canDelete && {
                name: "Delete",
                handler() {
                  deleteHandler(renderData?.id, {
                    onSuccess(): any {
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

export default RoomColumns;
