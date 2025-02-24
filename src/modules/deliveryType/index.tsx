import React from "react";
import { Route } from "react-router-dom";
import { DeliveryTypePage } from "./pages";

function Index() {
  return (
    <Route path="/delivery-type">
      <Route path={""} element={<DeliveryTypePage />} />
    </Route>
  );
}

export default Index;
