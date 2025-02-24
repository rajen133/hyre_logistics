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

  const TableColumns = ProductRequestTableColumn({
    listType: activeTab,
    query: {},
  });
  const requestList = useMemo(() => {
    const approvedList = lists?.filter(
      (e) => e?.status == PurchaseOrderStatusEnum.APPROVED,
    );
    const pendingList = lists?.filter(
      (e) => e?.status == PurchaseOrderStatusEnum.PENDING,
    );
    const receivedList = lists?.filter(
      (e) => e?.status == PurchaseOrderStatusEnum.RECEIVED,
    );
    const declinedList = lists?.filter(
      (e) => e?.status == PurchaseOrderStatusEnum.DECLINED,
    );

    const activeList = (() => {
      switch (activeTab) {
        case PurchaseOrderStatusEnum.APPROVED:
          return approvedList;
        case PurchaseOrderStatusEnum.DECLINED:
          return declinedList;
        case PurchaseOrderStatusEnum.RECEIVED:
          return receivedList;
        case PurchaseOrderStatusEnum.PENDING:
          return pendingList;
      }
    })();

    return {
      approvedList,
      pendingList,
      receivedList,
      declinedList,
      activeList,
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
            alsoFor={[RoleTypeEnum.STUDENT, RoleTypeEnum.STAFF]}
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
              count: requestList?.pendingList?.length,
            },
            {
              title: "Approved",
              pathName: String(PurchaseOrderStatusEnum.APPROVED),
              count: requestList?.approvedList?.length,
            },
            {
              title: "Declined",
              pathName: String(PurchaseOrderStatusEnum.DECLINED),
              count: requestList?.declinedList?.length,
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
          dataSource={requestList?.activeList}
        />

        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default ProductRequestPage;
