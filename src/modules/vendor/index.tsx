import React from "react";
import { Route } from "react-router-dom";
import {
  CourierRateValidityAlertPage,
  EditCourierRatePage,
  EditVendorPage,
  RatePriorityPage,
  VendorPage,
  ViewCourierRatePage,
} from "./pages";
import ContextProvider from "./context";
import { AccessPolicyEnum, ParamsNames } from "interfaces";
import { CanAccessPage } from "components";

function Index() {
  return (
    <Route path={"vendor/"} element={<ContextProvider />}>
      <Route
        path={""}
        element={
          <CanAccessPage requirement={AccessPolicyEnum.VENDOR_MANAGEMENT}>
            <VendorPage />
          </CanAccessPage>
        }
      />
      <Route
        path={"create"}
        element={
          <CanAccessPage requirement={AccessPolicyEnum.VENDOR_MANAGEMENT}>
            <EditVendorPage />
          </CanAccessPage>
        }
      />
      <Route
        path={`edit/:${ParamsNames.ID}`}
        element={
          <CanAccessPage requirement={AccessPolicyEnum.VENDOR_MANAGEMENT}>
            <EditVendorPage />
          </CanAccessPage>
        }
      />
      <Route
        path={`courier-rate`}
        element={
          <CanAccessPage requirement={AccessPolicyEnum.COURIER_RATE}>
            <ViewCourierRatePage />
          </CanAccessPage>
        }
      />
      <Route
        path={`rate-priority`}
        element={
          <CanAccessPage requirement={AccessPolicyEnum.COURIER_RATE}>
            <RatePriorityPage />
          </CanAccessPage>
        }
      />
      <Route
        path={`courier-rate/edit`}
        element={
          <CanAccessPage requirement={AccessPolicyEnum.COURIER_RATE}>
            <EditCourierRatePage />
          </CanAccessPage>
        }
      />
      <Route
        path={`courier-rate/validity-alert`}
        element={
          <CanAccessPage requirement={AccessPolicyEnum.COURIER_RATE}>
            <CourierRateValidityAlertPage />
          </CanAccessPage>
        }
      />
    </Route>
  );
}

export default Index;
