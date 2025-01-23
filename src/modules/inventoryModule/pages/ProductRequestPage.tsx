import React, { useContext, useEffect, useMemo, useState } from "react";

import { Outlet, useNavigate } from "react-router-dom";

import {
  AuthWrapper,
  MyButton,
  TabComponent,
  TableComponent,
} from "components";
import {
  BusinessPermissionEnum,
  IconTypeEnum,
  PurchaseOrderStatusEnum,
  RoleTypeEnum,
} from "interfaces";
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
  const [activeTab, setActiveTab] = useState<PurchaseOrderStatusEnum>(
    PurchaseOrderStatusEnum.PENDING,
  );

  const TableColumns = ProductRequestTableColumn({});
  const productRequestList = useMemo(() => {
    const approvedList = lists?.filter(
      (e) => e?.status == PurchaseOrderStatusEnum.APPROVED,
    );
    const pendingList = lists?.filter(
      (e) => e?.status == PurchaseOrderStatusEnum.PENDING,
    );

    return {
      approvedList,
      pendingList,
    };
  }, [lists, activeTab]);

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
            alsoFor={[RoleTypeEnum.STUDENT]}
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
        <TabComponent
          control={"state"}
          tabs={[
            {
              title: "Pending",
              pathName: String(PurchaseOrderStatusEnum.PENDING),
              count: productRequestList?.pendingList?.length,
            },
            {
              title: "Approved",
              pathName: String(PurchaseOrderStatusEnum.APPROVED),
              count: productRequestList?.approvedList?.length,
            },
          ]}
          stateControl={{
            activeTab: activeTab,
            setActiveTabHandler(name: any) {
              setActiveTab(name);
            },
          }}
        />
        <TableComponent
          onRowClickHandler={(key, details: any) => {
            navigate(PageLinks.inventoryProductRequest.details(details?.id));
          }}
          loading={{
            isLoading: isLoading,
          }}
          column={TableColumns}
          dataSource={
            activeTab == PurchaseOrderStatusEnum.PENDING
              ? productRequestList?.pendingList
              : productRequestList?.approvedList
          }
        />

        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default ProductRequestPage;
