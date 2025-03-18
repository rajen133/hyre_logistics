import React from "react";
import { Route } from "react-router-dom";
import {
  BadgePage,
  CouponPage,
  DeliveryTypePage,
  EditBadgePage,
  EditCouponPage,
  EditDeliveryTypePage,
} from "./pages";
import ContextProvider from "./context";
import { ParamsNames } from "interfaces";

function Index() {
  return (
    <Route path={"setup/"} element={<ContextProvider />}>
      <Route path="delivery-type">
        <Route path={""} element={<DeliveryTypePage />} />
        <Route path={"create"} element={<EditDeliveryTypePage />} />
        <Route
          path={`edit/:${ParamsNames.ID}`}
          element={<EditDeliveryTypePage />}
        />
      </Route>
      <Route path="badge">
        <Route path={""} element={<BadgePage />} />
        <Route path={"create"} element={<EditBadgePage />} />
        <Route path={`edit/:${ParamsNames.ID}`} element={<EditBadgePage />} />
      </Route>{" "}
      <Route path="coupon">
        <Route path={""} element={<CouponPage />} />
        <Route path={"create"} element={<EditCouponPage />} />
        <Route path={`edit/:${ParamsNames.ID}`} element={<EditCouponPage />} />
      </Route>
    </Route>
  );
}

export default Index;
