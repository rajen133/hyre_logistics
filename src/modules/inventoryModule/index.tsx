import React from "react";
import { Route } from "react-router-dom";

import { AuthWrapper } from "components";
import {
  BusinessPermissionEnum,
  ParamsStringEnum,
  RoleTypeEnum,
} from "interfaces";

import ContextProvider from "./context";
import {
  EditProductPage,
  EditProductRequestPage,
  EditPurchaseOrderPage,
  EditVendorPage,
  InventoryReportPage,
  ProductPage,
  ProductRequestBillingPage,
  ProductRequestPage,
  PurchaseOrderPage,
  SalesReportPage,
  VendorPage,
} from "./pages";
import {
  ProductRequestDetailsModal,
  PurchaseOrderDetailsModal,
  PurchaseOrderLetterModal,
} from "./modal";

function Index() {
  return (
    <Route path="/inventory" Component={ContextProvider}>
      {/*TODO: update permission*/}
      <Route
        path={"inventory-report"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.PRODUCT_REQUEST_VIEW}
          >
            <InventoryReportPage />
          </AuthWrapper>
        }
      />
      {/*TODO: update permission*/}
      <Route
        path={"sales-report"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.PRODUCT_REQUEST_VIEW}
          >
            <SalesReportPage />
          </AuthWrapper>
        }
      />
      <Route path={""}>
        <Route
          path={""}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.PRODUCT_VIEW}
            >
              <ProductPage />
            </AuthWrapper>
          }
        />
        <Route
          path={"create"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.PRODUCT_CREATE}
            >
              <EditProductPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.PRODUCT_UPDATE}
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
              business_permission={BusinessPermissionEnum.PURCHASE_ORDER_VIEW}
            >
              <PurchaseOrderPage />
            </AuthWrapper>
          }
        >
          <Route
            path={`letter/:${ParamsStringEnum.ID}`}
            element={<PurchaseOrderLetterModal />}
          />{" "}
          <Route
            path={`details/:${ParamsStringEnum.ID}`}
            element={<PurchaseOrderDetailsModal />}
          />
        </Route>
        <Route
          path={"create"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.PURCHASE_ORDER_CREATE}
            >
              <EditPurchaseOrderPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.PURCHASE_ORDER_UPDATE}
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
              alsoFor={[RoleTypeEnum.STUDENT, RoleTypeEnum.STAFF]}
              business_permission={BusinessPermissionEnum.PRODUCT_REQUEST_VIEW}
            >
              <ProductRequestPage />
            </AuthWrapper>
          }
        >
          <Route
            path={`details/:${ParamsStringEnum.ID}`}
            element={
              <AuthWrapper
                hideChild
                alsoFor={[RoleTypeEnum.STUDENT, RoleTypeEnum.STAFF]}
                business_permission={
                  BusinessPermissionEnum.PRODUCT_REQUEST_VIEW
                }
              >
                <ProductRequestDetailsModal />
              </AuthWrapper>
            }
          />
        </Route>
        <Route
          path={"create"}
          element={
            <AuthWrapper
              alsoFor={[RoleTypeEnum.STUDENT, RoleTypeEnum.STAFF]}
              business_permission={
                BusinessPermissionEnum.PRODUCT_REQUEST_CREATE
              }
            >
              <EditProductRequestPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              alsoFor={[RoleTypeEnum.STUDENT, RoleTypeEnum.STAFF]}
              business_permission={
                BusinessPermissionEnum.PRODUCT_REQUEST_UPDATE
              }
            >
              <EditProductRequestPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`billing/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={
                BusinessPermissionEnum.PRODUCT_REQUEST_UPDATE
              }
            >
              <ProductRequestBillingPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`student-fee/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={
                BusinessPermissionEnum.PRODUCT_REQUEST_UPDATE
              }
            >
              <ProductRequestBillingPage addStudentFee />
            </AuthWrapper>
          }
        />
      </Route>
      <Route path={"vendor"}>
        <Route
          path={""}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.VENDOR_VIEW}
            >
              <VendorPage />
            </AuthWrapper>
          }
        />
        <Route
          path={"create"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.VENDOR_CREATE}
            >
              <EditVendorPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.VENDOR_UPDATE}
            >
              <EditVendorPage />
            </AuthWrapper>
          }
        />
      </Route>
    </Route>
  );
}

export default Index;
