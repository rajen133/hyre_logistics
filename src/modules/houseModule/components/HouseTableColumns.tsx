import React from "react";
import { useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { MyMoreOptionButton } from "components";
import { HouseInterface, TableColumnInterface } from "interfaces";

function HouseTableColumns(): TableColumnInterface<HouseInterface>[] {
  const navigate = useNavigate();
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
            ]}
          />
        );
      },
    },
  ];
}

export default HouseTableColumns;
