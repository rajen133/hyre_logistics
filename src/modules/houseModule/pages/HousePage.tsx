import React, { useContext, useEffect } from "react";

import { PageTemplate } from "templates";
import { AuthWrapper, MyButton, TableComponent } from "components";

import { HouseContext } from "../context";
import { HouseTableColumns } from "../components";
import { IconTypeEnum, BusinessPermissionEnum } from "interfaces";
import { PageLinks } from "routes";
import { useNavigate } from "react-router-dom";

function HousePage() {
  const navigate = useNavigate();
  const {
    houses,
    isLoading,
    handlers: { getHousesHandler, setHousePriorityHandler },
  } = useContext(HouseContext);
  const HouseTable = HouseTableColumns();

  useEffect(() => {
    getHousesHandler();
  }, []);
  return (
    <PageTemplate
      title={"House"}
      breadcrumb={[
        {
          name: "Setup",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-end"}>
          <AuthWrapper
            hideChild
            business_permission={BusinessPermissionEnum.HOUSE_CREATE}
          >
            <MyButton
              isOutline
              size={"sm"}
              colorType={"primary"}
              name={"Add"}
              iconType={IconTypeEnum.ADD}
              onClick={() => navigate(PageLinks.house.createHouse)}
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
              setHousePriorityHandler(
                payload?.map((e) => {
                  return {
                    priority: e?.priority,
                    house_id: e?.data?.id,
                  };
                }),
              );
            },
          }}
          column={HouseTable}
          dataSource={houses}
        />
      </div>
    </PageTemplate>
  );
}

export default HousePage;
