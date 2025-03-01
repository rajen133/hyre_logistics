import React from "react";
import { Route } from "react-router-dom";
import { DeliveryTypePage, EditDeliveryTypePage } from "./pages";
import ContextProvider from "./context";
import { ParamsNames } from "interfaces";

function Index() {
  return (
    <Route path="/delivery-type" element={<ContextProvider />}>
      <Route path={""} element={<DeliveryTypePage />} />
      <Route path={"create"} element={<EditDeliveryTypePage />} />
      <Route
        path={`edit/:${ParamsNames.ID}`}
        element={<EditDeliveryTypePage />}
      />
    </Route>
  );
}

export default Index;
