import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { TableColumnInterface, RoomInterface } from "interfaces";
import { MyMoreOptionButton } from "components";
import { PageLinks } from "routes";

import { RoomDataContext } from "../context";

function RoomColumns(query): TableColumnInterface<RoomInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(RoomDataContext);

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
              {
                name: "Edit",
                handler() {
                  navigate(PageLinks.room.edit(renderData?.id));
                },
              },
              {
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
