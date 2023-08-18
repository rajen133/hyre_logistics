import React from "react";
import { Route, Routes } from "react-router-dom";

import { PrivateRouteComponent, PublicRouteComponent } from "./components";
import {
  AuthRoutes,
  DashboardRoutes,
  GradeRoutes,
  SectionRoutes,
  HouseRoutes,
  SubjectRoutes,
  YearRoutes,
  BankRoutes,
  ProfileRoutes,
} from "../modules";

export default function AuthRoute() {
  return (
    <Routes>
      <Route path="/" element={<PublicRouteComponent />}>
        {AuthRoutes()}
      </Route>
      <Route path="/" element={<PrivateRouteComponent />}>
        {DashboardRoutes()}
        {BankRoutes()}
        {GradeRoutes()}
        {SectionRoutes()}
        {HouseRoutes()}
        {SubjectRoutes()}
        {YearRoutes()}
        {ProfileRoutes()}
      </Route>

      {/*<Route path="*" element={<Page404 />} />*/}
    </Routes>
  );
}
