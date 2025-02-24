import React from "react";
import { Route } from "react-router-dom";
import { ParcelPage } from "./pages";

function Index() {
  return <Route path={"parcel"} element={<ParcelPage />} />;
}

export default Index;
