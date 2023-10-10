import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { MyMoreOptionButton } from "components";
import { HouseInterface, TableColumnInterface } from "interfaces";
import { HouseContext } from "../context";

function HouseTableColumns(): TableColumnInterface<HouseInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteHouseHandler, getHousesHandler },
  } = useContext(HouseContext);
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
      title: "Code",
      render(renderData) {
        return <span>{renderData?.code}</span>;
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
                  navigate(PageLinks.house.editHouse(renderData?.id));
                },
              },
              {
                name: "Delete",
                handler() {
                  deleteHouseHandler(renderData?.id, {
                    onSuccess(payload?: any): any {
                      getHousesHandler();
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

export default HouseTableColumns;
