import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import { AuthWrapper, MyButton, TableComponent } from "components";
import { IconTypeEnum, BusinessPermissionEnum } from "interfaces";
import { PageLinks } from "routes";

import { RackColumns } from "../components";
import { RackDataContext } from "../context";

function RackPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(RackDataContext);

  const TableColumns = RackColumns({});

  useEffect(() => {
    getListsHandler({});
  }, []);
  return (
    <PageTemplate
      title={"Rack"}
      breadcrumb={[
        {
          name: "Setup",
        },
        {
          name: "Library",
        },
        {
          name: "Rack",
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
              size={"sm"}
              isOutline
              colorType={"primary"}
              name={"Add"}
              iconType={IconTypeEnum.ADD}
              onClick={() => navigate(PageLinks.rack.create)}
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

export default RackPage;
