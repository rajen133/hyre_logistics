import React, { useContext, useEffect } from "react";

import { Outlet, useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import { MyButton, TableComponent } from "components";
import { IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";

import { UserLevelColumns } from "../components";
import { UserLevelDataContext } from "../context";

function UserLevelPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler, setPriorityHandler },
  } = useContext(UserLevelDataContext);

  const tableColumn = UserLevelColumns({});

  useEffect(() => {
    getListsHandler({});
  }, []);
  return (
    <PageTemplate
      title={"User Level"}
      breadcrumb={[
        {
          name: "Platform Setting",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-between items-center"}>
          <div></div>
          <div className={"flex items-center gap-5"}>
            <MyButton
              name={"Add"}
              colorType={"dark_blue"}
              size={"sm"}
              iconType={IconTypeEnum.ADD}
              onClick={() => navigate(PageLinks.userLevel.create)}
            />
          </div>
        </div>
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          draggable={{
            isDraggable: true,
            onDragEnd(payload) {
              setPriorityHandler(
                payload?.map((e) => {
                  return {
                    priority: e?.priority,
                    user_level_id: e?.data?.id,
                  };
                }),
              );
            },
          }}
          column={tableColumn}
          dataSource={lists}
        />
        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default UserLevelPage;
