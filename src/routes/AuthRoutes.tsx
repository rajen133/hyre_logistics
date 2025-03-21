import React, { useEffect } from "react";
import { Navigate, Outlet, Route, Routes, useNavigate } from "react-router-dom";

import {
  SetupRoute,
  KYCRoute,
  DashboardRoute,
  AuthenticationRoute,
  VendorRoute,
  OrderRoute,
  WalletRoute,
} from "../modules";
import { useAppContext } from "context";
import { PageLinks } from "constant";
import { NotFoundComponent } from "components";

export default function AuthRoute() {
  return (
    <Routes>
      <Route path="/" element={<PublicRouteComponent />}>
        {AuthenticationRoute()}
      </Route>
      <Route path="/" element={<PrivateRouteComponent />}>
        {SetupRoute()}
        {DashboardRoute()}
        {KYCRoute()}
        {OrderRoute()}
        {VendorRoute()}
        {WalletRoute()}
      </Route>
      <Route path={"*"} element={<NotFoundComponent />} />
    </Routes>
  );
}

function PrivateRouteComponent() {
  const { isAuthenticated, isAuthenticating } = useAppContext();

  if (isAuthenticating) return <></>;
  return isAuthenticated ? (
    <Outlet />
  ) : (
    <Navigate to={PageLinks.auth.login} replace />
  );
}

function PublicRouteComponent() {
  const { isAuthenticated, isAuthenticating } = useAppContext();
  const navigate = useNavigate();
  useEffect(() => {
    if (isAuthenticated) {
      navigate(PageLinks.dashboard.list, {
        replace: true,
      });
    }
  }, [isAuthenticated]);
  if (isAuthenticating) return <></>;

  return !isAuthenticated ? <Outlet /> : <></>;
}
