import React, { useEffect, useMemo } from "react";
import { Navigate, Outlet, Route, Routes, useLocation, useNavigate } from "react-router-dom";

import {
  SetupRoute,
  KYCRoute,
  DashboardRoute,
  AuthenticationRoute,
  VendorRoute,
  OrderRoute,
  PublicOrderRoute,
  WalletRoute,
  HumeRoute,
  AppsRoute,
} from "../modules";
import { useAppContext } from "context";
import { PageLinks } from "constant";
import { NotFoundComponent } from "components";
import { AnimatePresence } from "framer-motion";
import { QueryNames } from "interfaces";
import { getSanitizedReturnUrl } from "utils";

export default function AuthRoute() {
  const location = useLocation();
  return (
    <AnimatePresence mode={"wait"}>
      <Routes key={location?.pathname}>
        <Route path="/" element={<PublicRouteComponent />}>
          {AuthenticationRoute()}
        </Route>
        {PublicOrderRoute()}
        <Route path="/" element={<PrivateRouteComponent />}>
          {SetupRoute()}
          {DashboardRoute()}
          {KYCRoute()}
          {OrderRoute()}
          {VendorRoute()}
          {WalletRoute()}
          {AppsRoute()}
          {HumeRoute()}
        </Route>
        <Route path={"*"} element={<NotFoundComponent />} />
      </Routes>
    </AnimatePresence>
  );
}

function PrivateRouteComponent() {
  const { isAuthenticated, isAuthenticating } = useAppContext();
  const location = useLocation();
  const canAccess = isAuthenticated;
  const currentReturnUrl = `${location.pathname}${location.search}${location.hash}`;

  if (isAuthenticating) return null;

  if (canAccess) return <Outlet />;

  const search = new URLSearchParams();
  search.set(QueryNames.RETURN_URL, currentReturnUrl);

  return <Navigate to={`${PageLinks.auth.login}?${search.toString()}`} replace />;
}

function PublicRouteComponent() {
  const { isAuthenticated, isAuthenticating } = useAppContext();
  const navigate = useNavigate();
  const location = useLocation();
  const returnUrl = useMemo(() => {
    const query = new URLSearchParams(location.search);
    return getSanitizedReturnUrl(query.get(QueryNames.RETURN_URL));
  }, [location.search]);

  useEffect(() => {
    if (!isAuthenticated) return;

    navigate(returnUrl || PageLinks.dashboard.list, {
      replace: true,
    });
  }, [isAuthenticated, navigate, returnUrl]);
  if (isAuthenticating) return null;

  return !isAuthenticated ? <Outlet /> : null;
}
