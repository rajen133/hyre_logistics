import React from "react";
import { Route } from "react-router-dom";
import { EditVendorPage, VendorPage, EditCourierRatePage } from "./pages";
import ContextProvider from "./context";
import { ParamsNames } from "interfaces";

function Index() {
  return (
    <Route path={"vendor/"} element={<ContextProvider />}>
      <Route path={""} element={<VendorPage />} />
      <Route path={"create"} element={<EditVendorPage />} />
      <Route path={`edit/:${ParamsNames.ID}`} element={<EditVendorPage />} />
      <Route path={`courier-rate`} element={<EditCourierRatePage />} />
    </Route>
  );
}

export default Index;
