import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { AuthWrapper, MyButton, TableComponent } from "components";
import { BusinessPermissionEnum, IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";

import { VendorTableColumn } from "../components";
import { VendorContext } from "../context";
import { PageTemplate } from "templates";

function VendorPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(VendorContext);

  const TableColumns = VendorTableColumn({});

  useEffect(() => {
    getListsHandler({});
  }, []);
  return (
    <PageTemplate
      title={"Vendor"}
      breadcrumb={[
        {
          name: "Inventory",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-end"}>
          <AuthWrapper
            hideChild={true}
            business_permission={BusinessPermissionEnum.VENDOR_CREATE}
          >
            <MyButton
              onClick={() => navigate(PageLinks.inventoryVendor.create)}
              size={"sm"}
              name={"Add"}
              iconType={IconTypeEnum.ADD}
              colorType={"dark_blue"}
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

export default VendorPage;
