import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { IconTypeEnum, BusinessPermissionEnum } from "interfaces";
import { AuthWrapper, MyButton, TableComponent } from "components";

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
          <AuthWrapper
            hideChild
            business_permission={BusinessPermissionEnum.RACK_CREATE}
          >
            <MyButton
              colorType={"primary"}
              name={"Add"}
              size={"sm"}
              isOutline
              iconType={IconTypeEnum.ADD}
              onClick={() => navigate(PageLinks.room.create)}
            />
          </AuthWrapper>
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
