import React from "react";
import { Route } from "react-router-dom";

import { AuthWrapper } from "components";
import { BusinessPermissionEnum, ParamsStringEnum } from "interfaces";

import ContextProvider from "./context";
import {
  DiscountGradeFeePage,
  EditFeeCategoryPage,
  EditGradeFeePage,
  FeeCategoryPage,
  GenerateInvoicePage,
  GradeFeePage,
  InvoicePage,
  InvoicePaymentPage,
  PaymentListPage,
  BillSettingPage,
  EditBillSettingPage,
  DepositPage,
  EditDepositPage,
} from "./pages";

function Index() {
  return (
    <Route path="/billing" Component={ContextProvider}>
      <Route path={"setting"}>
        <Route
          path={""}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.BILL_SETTING_VIEW}
            >
              <BillSettingPage />
            </AuthWrapper>
          }
        />
        <Route
          path={"create"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.BILL_SETTING_CREATE}
            >
              <EditBillSettingPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.BILL_SETTING_UPDATE}
            >
              <EditBillSettingPage />
            </AuthWrapper>
          }
        />
      </Route>
      <Route
        path={"payment-history"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.PAYMENT_VIEW}
          >
            <PaymentListPage />
          </AuthWrapper>
        }
      />
      <Route path={"invoice"}>
        <Route
          path={``}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.INVOICE_VIEW}
            >
              <InvoicePage />
            </AuthWrapper>
          }
        />
        <Route
          path={`payment`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.PAYMENT_CREATE}
            >
              <InvoicePaymentPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`generate`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.INVOICE_GENERATE}
            >
              <GenerateInvoicePage />
            </AuthWrapper>
          }
        />
      </Route>
      <Route path={"fee-category"}>
        <Route
          path={"create"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.FEE_CATEGORY_CREATE}
            >
              <EditFeeCategoryPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.FEE_CATEGORY_UPDATE}
            >
              <EditFeeCategoryPage />
            </AuthWrapper>
          }
        />
        <Route
          path={""}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.FEE_CATEGORY_VIEW}
            >
              <FeeCategoryPage />
            </AuthWrapper>
          }
        />
      </Route>
      <Route path={"grade-fee"}>
        <Route
          path={"create"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.GRADE_WISE_FEE_CREATE}
            >
              <EditGradeFeePage />
            </AuthWrapper>
          }
        />
        <Route
          path={""}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.GRADE_WISE_FEE_VIEW}
            >
              <GradeFeePage />
            </AuthWrapper>
          }
        />
      </Route>
      <Route path={"student-discount"}>
        <Route
          path={""}
          element={
            <AuthWrapper
              business_permission={
                BusinessPermissionEnum.STUDENT_DISCOUNT_CREATE
              }
            >
              <DiscountGradeFeePage />
            </AuthWrapper>
          }
        />
      </Route>
      <Route path={"student-deposit"}>
        <Route
          path={""}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.DEPOSIT_VIEW}
            >
              <DepositPage />
            </AuthWrapper>
          }
        />
        <Route
          path={"create"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.DEPOSIT_CREATE}
            >
              <EditDepositPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.DEPOSIT_UPDATE}
            >
              <EditDepositPage />
            </AuthWrapper>
          }
        />
      </Route>
    </Route>
  );
}

export default Index;
