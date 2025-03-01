import React, { useEffect } from "react";
import { Navigate, Outlet, Route, Routes, useNavigate } from "react-router-dom";

import {
  DeliveryTypeRoute,
  ParcelRoute,
  KYCRoute,
  DashboardRoute,
  AuthenticationRoute,
} from "../modules";
import { useAppContext } from "context";
import { Loader } from "components";
import { PageLinks } from "constant";

export default function AuthRoute() {
  return (
    <Routes>
      <Route path="/" element={<PublicRouteComponent />}>
        {AuthenticationRoute()}
      </Route>
      <Route path="/" element={<PrivateRouteComponent />}>
        {DeliveryTypeRoute()}
        {DashboardRoute()}
        {ParcelRoute()}
        {KYCRoute()}
      </Route>
    </Routes>
  );
}

function PrivateRouteComponent() {
  const { isAuthenticating, isAuthenticated } = useAppContext();

  if (isAuthenticating) {
    return <Loader />;
  }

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

  if (isAuthenticating) {
    return <Loader />;
  }

  return !isAuthenticated ? <Outlet /> : <></>;
}
