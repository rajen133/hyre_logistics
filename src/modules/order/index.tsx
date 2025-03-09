import React from "react";
import { Route } from "react-router-dom";
import { ShipmentRequestPage } from "./pages";
import ContextProvider from "./context";

function Index() {
  return (
    <Route path={"order/"} element={<ContextProvider />}>
      <Route path={"shipment-request"} element={<ShipmentRequestPage />} />
    </Route>
  );
}

export default Index;
