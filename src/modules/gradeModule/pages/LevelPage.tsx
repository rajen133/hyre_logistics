import React, { useContext, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { IconTypeEnum, BusinessPermissionEnum } from "interfaces";
import { AuthWrapper, MyButton, TableComponent } from "components";

import { LevelContext } from "../context";
import { LevelTableColumns } from "../components";

function LevelPage() {
  const {
    lists,
    isLoading,
    handlers: { getListsHandler, setPriorityHandler },
  } = useContext(LevelContext);
  const table = LevelTableColumns();
  const navigate = useNavigate();
  useEffect(() => {
    getListsHandler();
  }, []);
  return (
    <PageTemplate
      title={"Level"}
      breadcrumb={[
        {
          name: "Setup",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-end gap-4"}>
          <AuthWrapper
            hideChild
            business_permission={BusinessPermissionEnum.LEVEL_CREATE}
          >
            <MyButton
              size={"sm"}
              colorType={"dark_blue"}
              name={"Add"}
              iconType={IconTypeEnum.ADD}
              onClick={() => navigate(PageLinks.gradeLevel.create)}
            />
          </AuthWrapper>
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
                    level_id: e?.data?.id,
                  };
                }),
              );
            },
          }}
          column={table}
          dataSource={lists}
        />
        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default LevelPage;
