import React from "react";
import { Route } from "react-router-dom";
import {
  ActivityDetailsPage,
  ActivityPage,
  ShipmentRequestPage,
} from "./pages";
import ContextProvider from "./context";
import { ParamsNames } from "interfaces";

function Index() {
  return (
    <Route path={"order/"} element={<ContextProvider />}>
      <Route path={"shipment-request"} element={<ShipmentRequestPage />} />
      <Route path={"activity"} element={<ActivityPage />}>
        <Route path={`:${ParamsNames.ID}`} element={<ActivityDetailsPage />} />
      </Route>
    </Route>
  );
}

export default Index;
