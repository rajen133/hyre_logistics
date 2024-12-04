import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { AuthWrapper, MyButton, TableComponent } from "components";
import { BusinessPermissionEnum, IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";

import { PurchaseOrderTableColumn } from "../components";
import { PurchaseOrderContext } from "../context";
import { PageTemplate } from "templates";

function PurchaseOrderPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(PurchaseOrderContext);

  const TableColumns = PurchaseOrderTableColumn({});

  useEffect(() => {
    getListsHandler({});
  }, []);
  return (
    <PageTemplate title={"Purchase Order"}>
      <div className={"Purchase Order"}>
        <div className={"flex flex-col gap-5"}>
          <div className={"flex justify-end"}>
            <AuthWrapper
              hideChild={true}
              business_permission={BusinessPermissionEnum.PURCHASE_ORDER_CREATE}
            >
              <MyButton
                onClick={() =>
                  navigate(PageLinks.inventoryPurchaseOrder.create)
                }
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
      </div>
    </PageTemplate>
  );
}

export default PurchaseOrderPage;
