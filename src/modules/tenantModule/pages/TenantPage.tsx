import React, { useContext, useEffect } from "react";

import { PageTemplate } from "templates";
import { MyButton, TableComponent } from "components";

import { TenantContext } from "../context";
import { TenantTableColumns } from "../components";
import { IconTypeEnum } from "interfaces";
import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";

function TenantPage() {
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(TenantContext);
  const navigate = useNavigate();
  useEffect(() => {
    getListsHandler({});
  }, []);

  return (
    <PageTemplate title={"Tenant"}>
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-end"}>
          <MyButton
            name={"Add"}
            size={"sm"}
            colorType={"dark_blue"}
            onClick={() => navigate(PageLinks.tenant.create)}
            iconType={IconTypeEnum.ADD}
          />
        </div>
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          onRowClickHandler={(index, details) => {
            navigate(PageLinks.tenant.details(details?.id));
          }}
          column={TenantTableColumns({})}
          dataSource={lists}
        />
      </div>
    </PageTemplate>
  );
}

export default TenantPage;
