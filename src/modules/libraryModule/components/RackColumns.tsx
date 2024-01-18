import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { TableColumnInterface, RackInterface } from "interfaces";
import { MyMoreOptionButton } from "components";
import { PageLinks } from "routes";
import { OptionContext } from "context";

import { RackDataContext } from "../context";

function RackColumns(query): TableColumnInterface<RackInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(RackDataContext);
  const {
    optionObjects: { roomOptionsObject },
  } = useContext(OptionContext);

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
      title: "Room",
      render(renderData) {
        return (
          <span>{roomOptionsObject?.[renderData?.room_id]?.name || "-"}</span>
        );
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
                  navigate(PageLinks.rack.edit(renderData?.id));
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

export default RackColumns;
