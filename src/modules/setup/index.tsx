import React from "react";
import { Route } from "react-router-dom";
import {
  BadgePage,
  CarrierPage,
  CouponPage,
  DeliveryTypePage,
  EditBadgePage,
  EditCarrierPage,
  EditCouponPage,
  EditDeliveryTypePage,
  ReferralPage,
  ApplyReferralsPage,
  UserPage,
  EditUserForm,
  CustomerPage,
  CommodityPage,
  EditCommodityPage,
  DeliveryLocationPage,
  DeliveryLocationRegionPage,
  DeliveryLocationSubZonePage,
  EditDeliveryLocationPage,
  EditSettingPage,
  AuditLogPage,
  RestrictedGroupPage,
  RolePage,
  RoleEditorPage,
} from "./pages";
import ContextProvider from "./context";
import { ParamsNames, UserType } from "interfaces";
import { AccessComponent, PageTransition } from "components";

const setupUserManagers = [
  UserType.HYRE,
  UserType.INTERNATIONAL_CARGO_VENDOR,
  UserType.DOMESTIC_LOGISTIC_VENDOR,
];

function Index() {
  return (
    <Route path={"setup/"} element={<ContextProvider />}>
      <Route path="delivery-type">
        <Route
          path={""}
          element={
            <AccessComponent accessBy={[UserType.HYRE]}>
              <DeliveryTypePage />
            </AccessComponent>
          }
        />

        <Route
          path={"create"}
          element={
            <AccessComponent accessBy={[UserType.HYRE]}>
              <EditDeliveryTypePage />
            </AccessComponent>
          }
        />
        <Route
          path="kyc"
          element={
            <AccessComponent accessBy={[UserType.HYRE]}>
              <ReferralPage />
            </AccessComponent>
          }
        />
        <Route />
        <Route
          path={`edit/:${ParamsNames.ID}`}
          element={
            <AccessComponent accessBy={[UserType.HYRE]}>
              <EditDeliveryTypePage />
            </AccessComponent>
          }
        />
      </Route>
      <Route path="users">
        <Route
          index
          element={
            <AccessComponent accessBy={setupUserManagers}>
              <UserPage />
            </AccessComponent>
          }
        />

        <Route
          path="create"
          element={
            <AccessComponent accessBy={setupUserManagers}>
              <EditUserForm />
            </AccessComponent>
          }
        />

        <Route
          path={`edit/:${ParamsNames.ID}`}
          element={
            <AccessComponent accessBy={setupUserManagers}>
              <EditUserForm />
            </AccessComponent>
          }
        />
      </Route>

      <Route
        path="roles"
        element={
          <AccessComponent accessBy={[UserType.HYRE]}>
            <RolePage />
          </AccessComponent>
        }
      />
      <Route
        path="roles/create"
        element={
          <AccessComponent accessBy={[UserType.HYRE]}>
            <RoleEditorPage />
          </AccessComponent>
        }
      />

      <Route
        path={`settings`}
        element={
          <AccessComponent accessBy={[UserType.HYRE]}>
            <EditSettingPage />
          </AccessComponent>
        }
      />
      <Route
        path={`audit-log`}
        element={
          <AccessComponent accessBy={[UserType.HYRE, UserType.INTERNATIONAL_CARGO_VENDOR]}>
            <AuditLogPage />
          </AccessComponent>
        }
      />
      <Route
        path={`customers`}
        element={
          <AccessComponent accessBy={[UserType.HYRE]}>
            <CustomerPage />
          </AccessComponent>
        }
      />
      <Route path="badge">
        <Route
          path={""}
          element={
            <AccessComponent accessBy={[UserType.HYRE]}>
              <BadgePage />
            </AccessComponent>
          }
        />
        <Route
          path={"create"}
          element={
            <AccessComponent accessBy={[UserType.HYRE]}>
              <EditBadgePage />
            </AccessComponent>
          }
        />
        <Route
          path={`edit/:${ParamsNames.ID}`}
          element={
            <AccessComponent accessBy={[UserType.HYRE]}>
              <EditBadgePage />
            </AccessComponent>
          }
        />
      </Route>
      <Route path="carrier">
        <Route
          path={""}
          element={
            <AccessComponent accessBy={[UserType.HYRE]}>
              <CarrierPage />
            </AccessComponent>
          }
        />
        <Route
          path={"create"}
          element={
            <AccessComponent accessBy={[UserType.HYRE]}>
              <EditCarrierPage />
            </AccessComponent>
          }
        />
        <Route
          path={`edit/:${ParamsNames.ID}`}
          element={
            <AccessComponent accessBy={[UserType.HYRE]}>
              <EditCarrierPage />
            </AccessComponent>
          }
        />
      </Route>
      <Route path="commodity">
        <Route
          path={""}
          element={
            <AccessComponent accessBy={[UserType.HYRE]}>
              <CommodityPage />
            </AccessComponent>
          }
        />
        <Route
          path={"create"}
          element={
            <AccessComponent accessBy={[UserType.HYRE]}>
              <EditCommodityPage />
            </AccessComponent>
          }
        />
        <Route
          path={`edit/:${ParamsNames.ID}`}
          element={
            <AccessComponent accessBy={[UserType.HYRE]}>
              <EditCommodityPage />
            </AccessComponent>
          }
        />
      </Route>
      <Route path="location">
        <Route
          path={""}
          element={
            <AccessComponent accessBy={[UserType.HYRE]}>
              <DeliveryLocationPage />
            </AccessComponent>
          }
        />
        <Route
          path={`:${"countryId"}/regions`}
          element={
            <AccessComponent accessBy={[UserType.HYRE]}>
              <DeliveryLocationRegionPage />
            </AccessComponent>
          }
        />
        <Route
          path={`:${"countryId"}/regions/:${"regionId"}/sub-zones`}
          element={
            <AccessComponent accessBy={[UserType.HYRE]}>
              <DeliveryLocationSubZonePage />
            </AccessComponent>
          }
        />
        <Route
          path={"create"}
          element={
            <AccessComponent accessBy={[UserType.HYRE]}>
              <EditDeliveryLocationPage />
            </AccessComponent>
          }
        />
        <Route
          path={`edit/:${ParamsNames.ID}`}
          element={
            <AccessComponent accessBy={[UserType.HYRE]}>
              <EditDeliveryLocationPage />
            </AccessComponent>
          }
        />
      </Route>
      <Route path="restricted-groups">
        <Route
          path={""}
          element={
            <AccessComponent accessBy={[UserType.HYRE]}>
              <RestrictedGroupPage />
            </AccessComponent>
          }
        />
      </Route>
      <Route path="coupon">
        <Route
          path={""}
          element={
            <AccessComponent accessBy={[UserType.HYRE]}>
              <CouponPage />
            </AccessComponent>
          }
        />
        <Route
          path={"create"}
          element={
            <AccessComponent accessBy={[UserType.HYRE]}>
              <EditCouponPage />
            </AccessComponent>
          }
        />
        <Route
          path={`edit/:${ParamsNames.ID}`}
          element={
            <AccessComponent accessBy={[UserType.HYRE]}>
              <EditCouponPage />
            </AccessComponent>
          }
        />
      </Route>
      <Route path="referral">
        <Route
          path={""}
          element={
            <PageTransition>
              <AccessComponent accessBy={[UserType.USER]}>
                <ReferralPage />
              </AccessComponent>
            </PageTransition>
          }
        />
        <Route
          path={"apply"}
          element={
            <AccessComponent accessBy={[UserType.USER]}>
              <ApplyReferralsPage />
            </AccessComponent>
          }
        />
      </Route>
    </Route>
  );
}

export default Index;
