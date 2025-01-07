import React, { useContext, useEffect } from "react";

import { Outlet, useNavigate } from "react-router-dom";

import { AuthWrapper, MyButton, TableComponent } from "components";
import { BusinessPermissionEnum, IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";

import { ProductRequestTableColumn } from "../components";
import { ProductRequestContext } from "../context";
import { PageTemplate } from "templates";

function ProductRequestPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(ProductRequestContext);

  const TableColumns = ProductRequestTableColumn({});

  useEffect(() => {
    getListsHandler({});
  }, []);
  return (
    <PageTemplate
      title={"Product Request"}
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
            business_permission={BusinessPermissionEnum.PRODUCT_REQUEST_CREATE}
          >
            <MyButton
              onClick={() => navigate(PageLinks.inventoryProductRequest.create)}
              size={"sm"}
              name={"Add"}
              iconType={IconTypeEnum.ADD}
              colorType={"dark_blue"}
            />
          </AuthWrapper>
        </div>
        <TableComponent
          onRowClickHandler={(key, details: any) => {
            navigate(PageLinks.inventoryProductRequest.details(details?.id));
          }}
          loading={{
            isLoading: isLoading,
          }}
          column={TableColumns}
          dataSource={lists}
        />

        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default ProductRequestPage;
