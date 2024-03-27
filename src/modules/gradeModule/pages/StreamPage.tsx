import React, { useContext, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { IconTypeEnum, BusinessPermissionEnum } from "interfaces";
import { AuthWrapper, MyButton, TableComponent } from "components";

import { StreamContext } from "../context";
import { StreamTableColumns } from "../components";

function StreamPage() {
  const {
    lists,
    isLoading,
    handlers: { getListsHandler, setPriorityHandler },
  } = useContext(StreamContext);
  const table = StreamTableColumns();
  const navigate = useNavigate();
  useEffect(() => {
    getListsHandler();
  }, []);
  return (
    <PageTemplate
      title={"Stream"}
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
            business_permission={BusinessPermissionEnum.STREAM_CREATE}
          >
            <MyButton
              size={"sm"}
              isOutline
              colorType={"primary"}
              name={"Add"}
              iconType={IconTypeEnum.ADD}
              onClick={() => navigate(PageLinks.stream.create)}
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
                    stream_id: e?.data?.id,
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

export default StreamPage;
