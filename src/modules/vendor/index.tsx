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
import { ParamsNames, UserType } from "interfaces";
import { AccessComponent } from "components";

function Index() {
  return (
    <Route path={"vendor/"} element={<ContextProvider />}>
      <Route
        path={""}
        element={
          <AccessComponent accessBy={[UserType.HYRE]}>
            <VendorPage />
          </AccessComponent>
        }
      />
      <Route
        path={"create"}
        element={
          <AccessComponent accessBy={[UserType.HYRE]}>
            <EditVendorPage />
          </AccessComponent>
        }
      />
      <Route
        path={`edit/:${ParamsNames.ID}`}
        element={
          <AccessComponent accessBy={[UserType.HYRE]}>
            <EditVendorPage />
          </AccessComponent>
        }
      />
      <Route
        path={`courier-rate`}
        element={
          <AccessComponent accessBy={[UserType.HYRE]}>
            <ViewCourierRatePage />
          </AccessComponent>
        }
      />
      <Route
        path={`courier-rate/edit`}
        element={
          <AccessComponent accessBy={[UserType.HYRE]}>
            <EditCourierRatePage />
          </AccessComponent>
        }
      />
      <Route
        path={`courier-rate/validity-alert`}
        element={
          <AccessComponent accessBy={[UserType.HYRE]}>
            <CourierRateValidityAlertPage />
          </AccessComponent>
        }
      />
    </Route>
  );
}

export default Index;
