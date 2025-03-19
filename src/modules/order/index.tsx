import React from "react";
import { Route } from "react-router-dom";
import {
  ActivityDetailsPage,
  ActivityPage,
  CreateFITPage,
  ShipmentRequestPage,
} from "./pages";
import ContextProvider from "./context";
import { ParamsNames, UserType } from "interfaces";
import { AccessComponent } from "components";

function Index() {
  return (
    <Route path={"order/"} element={<ContextProvider />}>
      <Route
        path={"shipment-request"}
        element={
          <AccessComponent accessBy={[UserType.USER]}>
            <ShipmentRequestPage />
          </AccessComponent>
        }
      />
      <Route
        path={"create-fit"}
        element={
          <AccessComponent accessBy={[UserType.INTERNATIONAL_CARGO_VENDOR]}>
            <CreateFITPage />
          </AccessComponent>
        }
      />
      <Route path={"activity"} element={<ActivityPage />}>
        <Route path={`:${ParamsNames.ID}`} element={<ActivityDetailsPage />} />
      </Route>
      <Route
        path={`activity/details/:${ParamsNames.ID}`}
        element={<ActivityDetailsPage />}
      />
    </Route>
  );
}

export default Index;
