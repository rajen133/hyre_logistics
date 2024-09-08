import React from "react";
import { Route } from "react-router-dom";

import { AuthWrapper } from "components";
import { BusinessPermissionEnum, ParamsStringEnum } from "interfaces";

import ContextProvider from "./context";
import {
  EditPurchaseOrderPage,
  EditProductPage,
  EditVendorPage,
  ProductPage,
  PurchaseOrderPage,
  VendorPage,
  ProductRequestPage,
  EditProductRequestPage,
  InventoryPage,
} from "./pages";

function Index() {
  return (
    <Route path="/inventory" Component={ContextProvider}>
      {/*TODO: update business permission*/}
      <Route path={""} Component={InventoryPage}>
        <Route path={""}>
          <Route
            path={""}
            element={
              <AuthWrapper
                onlyShowMessage
                business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
              >
                <ProductPage />
              </AuthWrapper>
            }
          />
          <Route
            path={"create"}
            element={
              <AuthWrapper
                onlyShowMessage
                business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
              >
                <EditProductPage />
              </AuthWrapper>
            }
          />
          <Route
            path={`edit/:${ParamsStringEnum.ID}`}
            element={
              <AuthWrapper
                onlyShowMessage
                business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
              >
                <EditProductPage />
              </AuthWrapper>
            }
          />
        </Route>
        <Route path={"purchase-order"}>
          <Route
            path={""}
            element={
              <AuthWrapper
                onlyShowMessage
                business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
              >
                <PurchaseOrderPage />
              </AuthWrapper>
            }
          />
          <Route
            path={"create"}
            element={
              <AuthWrapper
                onlyShowMessage
                business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
              >
                <EditPurchaseOrderPage />
              </AuthWrapper>
            }
          />
          <Route
            path={`edit/:${ParamsStringEnum.ID}`}
            element={
              <AuthWrapper
                onlyShowMessage
                business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
              >
                <EditPurchaseOrderPage />
              </AuthWrapper>
            }
          />
        </Route>
        <Route path={"product-request"}>
          <Route
            path={""}
            element={
              <AuthWrapper
                onlyShowMessage
                business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
              >
                <ProductRequestPage />
              </AuthWrapper>
            }
          />
          <Route
            path={"create"}
            element={
              <AuthWrapper
                onlyShowMessage
                business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
              >
                <EditProductRequestPage />
              </AuthWrapper>
            }
          />
          <Route
            path={`edit/:${ParamsStringEnum.ID}`}
            element={
              <AuthWrapper
                onlyShowMessage
                business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
              >
                <EditProductRequestPage />
              </AuthWrapper>
            }
          />
        </Route>
        <Route path={"vendor"}>
          <Route
            path={""}
            element={
              <AuthWrapper
                onlyShowMessage
                business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
              >
                <VendorPage />
              </AuthWrapper>
            }
          />
          <Route
            path={"create"}
            element={
              <AuthWrapper
                onlyShowMessage
                business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
              >
                <EditVendorPage />
              </AuthWrapper>
            }
          />
          <Route
            path={`edit/:${ParamsStringEnum.ID}`}
            element={
              <AuthWrapper
                onlyShowMessage
                business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
              >
                <EditVendorPage />
              </AuthWrapper>
            }
          />
        </Route>
      </Route>
    </Route>
  );
}

export default Index;
