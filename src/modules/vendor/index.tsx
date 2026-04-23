import React from "react";
import { Route } from "react-router-dom";
import {
  CourierRateValidityAlertPage,
  EditCourierRatePage,
  EditVendorPage,
  VendorPage,
  ViewCourierRatePage,
} from "./pages";
import ContextProvider from "./context";
import { ACCESS_REQUIREMENTS } from "constant";
import { ParamsNames } from "interfaces";
import { CanAccessPage } from "components";

function Index() {
  return (
    <Route path={"vendor/"} element={<ContextProvider />}>
      <Route
        path={""}
        element={
          <CanAccessPage requirement={ACCESS_REQUIREMENTS.vendorManagement}>
            <VendorPage />
          </CanAccessPage>
        }
      />
      <Route
        path={"create"}
        element={
          <CanAccessPage requirement={ACCESS_REQUIREMENTS.vendorManagement}>
            <EditVendorPage />
          </CanAccessPage>
        }
      />
      <Route
        path={`edit/:${ParamsNames.ID}`}
        element={
          <CanAccessPage requirement={ACCESS_REQUIREMENTS.vendorManagement}>
            <EditVendorPage />
          </CanAccessPage>
        }
      />
      <Route
        path={`courier-rate`}
        element={
          <CanAccessPage requirement={ACCESS_REQUIREMENTS.courierRate}>
            <ViewCourierRatePage />
          </CanAccessPage>
        }
      />
      <Route
        path={`courier-rate/edit`}
        element={
          <CanAccessPage requirement={ACCESS_REQUIREMENTS.courierRate}>
            <EditCourierRatePage />
          </CanAccessPage>
        }
      />
      <Route
        path={`courier-rate/validity-alert`}
        element={
          <CanAccessPage requirement={ACCESS_REQUIREMENTS.courierRate}>
            <CourierRateValidityAlertPage />
          </CanAccessPage>
        }
      />
    </Route>
  );
}

export default Index;
