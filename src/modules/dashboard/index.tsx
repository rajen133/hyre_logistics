import React from "react";
import { Route } from "react-router-dom";
import { OrderPage } from "./pages";

function Index() {
  return (
    <Route path="/">
      <Route path={"admin"} element={<OrderPage />} />
    </Route>
  );
}

export default Index;
