import React from "react";
import { Route, Routes } from "react-router-dom";

import {
  DeliveryTypeRoute,
  ParcelRoute,
  KYCRoute,
  DashboardRoute,
} from "../modules";

export default function AuthRoute() {
  return (
    <Routes>
      <Route path="/">
        {DeliveryTypeRoute()}
        {DashboardRoute()}
        {ParcelRoute()}
        {KYCRoute()}
      </Route>
    </Routes>
  );
}
