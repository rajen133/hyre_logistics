import React, { useSyncExternalStore } from "react";

import { Outlet } from "react-router-dom";

import { TabComponent } from "components";
import { PageTemplate } from "templates";
import { PageLinks } from "routes";

function InventoryPage() {
  return (
    <PageTemplate title={"Inventory"}>
      <div className={"flex flex-col gap-2"}>
        <TabComponent
          tabs={[
            {
              title: "Products",
              pathName: PageLinks.inventoryProduct.list,
            },
            {
              title: "Purchase Order",
              pathName: PageLinks.inventoryPurchaseOrder.list,
            },
            {
              title: "Product Request",
              pathName: PageLinks.inventoryProductRequest.list,
            },
            {
              title: "Vendors",
              pathName: PageLinks.inventoryVendor.list,
            },
          ]}
        />
        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default InventoryPage;
