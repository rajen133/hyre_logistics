import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import { MyButton, TableComponent } from "components";
import { IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";

import { RoomColumns } from "../components";
import { RoomDataContext } from "../context";

function RoomPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(RoomDataContext);

  const TableColumns = RoomColumns({});

  useEffect(() => {
    getListsHandler({});
  }, []);
  return (
    <PageTemplate
      title={"Room"}
      breadcrumb={[
        {
          name: "Setup",
        },
        {
          name: "Library",
        },
        {
          name: "Room",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-between items-center"}>
          <div></div>
          <MyButton
            colorType={"primary"}
            name={"Add"}
            iconType={IconTypeEnum.ADD}
            onClick={() => navigate(PageLinks.room.create)}
          />
        </div>
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          column={TableColumns}
          dataSource={lists}
        />
      </div>
    </PageTemplate>
  );
}

export default RoomPage;
