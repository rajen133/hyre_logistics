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
} from "interfaces";
import { PageLinks } from "routes";
import { PageTemplate } from "templates";

import { PurchaseOrderTableColumn } from "../components";
import { PurchaseOrderContext } from "../context";

function PurchaseOrderPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(PurchaseOrderContext);
  const [activeTab, setActiveTab] = useState<PurchaseOrderStatusEnum>(
    PurchaseOrderStatusEnum.PENDING,
  );
  const TableColumns = PurchaseOrderTableColumn({
    listType: activeTab,
    query: {},
  });

  useEffect(() => {
    getListsHandler({});
  }, []);
  const purchaseOrderList = useMemo(() => {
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

  return (
    <PageTemplate
      title={"Purchase Order"}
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
            business_permission={BusinessPermissionEnum.PURCHASE_ORDER_CREATE}
          >
            <MyButton
              onClick={() => {
                navigate(PageLinks.inventoryPurchaseOrder.create);
              }}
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
              count: purchaseOrderList?.pendingList?.length,
            },
            {
              title: "Approved",
              pathName: String(PurchaseOrderStatusEnum.APPROVED),
              count: purchaseOrderList?.approvedList?.length,
            },
            {
              title: "Received",
              pathName: String(PurchaseOrderStatusEnum.RECEIVED),
              count: purchaseOrderList?.receivedList?.length,
            },
            {
              title: "Declined",
              pathName: String(PurchaseOrderStatusEnum.DECLINED),
              count: purchaseOrderList?.declinedList?.length,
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
          loading={{
            isLoading: isLoading,
          }}
          column={TableColumns}
          onRowClickHandler={(key, data) => {
            navigate(PageLinks.inventoryPurchaseOrder.details(data?.id));
          }}
          dataSource={purchaseOrderList?.activeList}
        />
        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default PurchaseOrderPage;
