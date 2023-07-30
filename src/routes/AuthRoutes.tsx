import React from "react";
import { Route, Routes } from "react-router-dom";

import { PrivateRouteComponent, PublicRouteComponent } from "./components";
import { AuthRoutes, DashboardRoutes } from "../modules";

export default function AuthRoute() {
  return (
    <Routes>
      <Route path="/" element={<PublicRouteComponent />}>
        {AuthRoutes()}
      </Route>
      <Route path="/" element={<PrivateRouteComponent />}>
        {DashboardRoutes()}
      </Route>

      {/*<Route path="*" element={<Page404 />} />*/}
    </Routes>
  );
}
