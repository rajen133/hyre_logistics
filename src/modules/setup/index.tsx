import React from "react";
import { Route } from "react-router-dom";
import { ACCESS_REQUIREMENTS } from "constant";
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
import { ParamsNames } from "interfaces";
import { CanAccessPage, PageTransition } from "components";

function Index() {
  return (
    <Route path={"setup/"} element={<ContextProvider />}>
      <Route path="delivery-type">
        <Route
          path={""}
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.deliveryType}>
              <DeliveryTypePage />
            </CanAccessPage>
          }
        />

        <Route
          path={"create"}
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.deliveryType}>
              <EditDeliveryTypePage />
            </CanAccessPage>
          }
        />
        <Route
          path="kyc"
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.referralManagement}>
              <ReferralPage />
            </CanAccessPage>
          }
        />
        <Route />
        <Route
          path={`edit/:${ParamsNames.ID}`}
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.deliveryType}>
              <EditDeliveryTypePage />
            </CanAccessPage>
          }
        />
      </Route>
      <Route path="users">
        <Route
          index
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.userManagement}>
              <UserPage />
            </CanAccessPage>
          }
        />

        <Route
          path="create"
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.userManagement}>
              <EditUserForm />
            </CanAccessPage>
          }
        />

        <Route
          path={`edit/:${ParamsNames.ID}`}
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.userManagement}>
              <EditUserForm />
            </CanAccessPage>
          }
        />
      </Route>

      <Route
        path="roles"
        element={
          <CanAccessPage requirement={ACCESS_REQUIREMENTS.roleManagement}>
            <RolePage />
          </CanAccessPage>
        }
      />
      <Route
        path="roles/create"
        element={
          <CanAccessPage requirement={ACCESS_REQUIREMENTS.roleManagement}>
            <RoleEditorPage />
          </CanAccessPage>
        }
      />

      <Route
        path={`settings`}
        element={
          <CanAccessPage requirement={ACCESS_REQUIREMENTS.systemSettings}>
            <EditSettingPage />
          </CanAccessPage>
        }
      />
      <Route
        path={`audit-log`}
        element={
          <CanAccessPage requirement={ACCESS_REQUIREMENTS.auditLog}>
            <AuditLogPage />
          </CanAccessPage>
        }
      />
      <Route
        path={`customers`}
        element={
          <CanAccessPage requirement={ACCESS_REQUIREMENTS.customers}>
            <CustomerPage />
          </CanAccessPage>
        }
      />
      <Route path="badge">
        <Route
          path={""}
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.badge}>
              <BadgePage />
            </CanAccessPage>
          }
        />
        <Route
          path={"create"}
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.badge}>
              <EditBadgePage />
            </CanAccessPage>
          }
        />
        <Route
          path={`edit/:${ParamsNames.ID}`}
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.badge}>
              <EditBadgePage />
            </CanAccessPage>
          }
        />
      </Route>
      <Route path="carrier">
        <Route
          path={""}
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.carrier}>
              <CarrierPage />
            </CanAccessPage>
          }
        />
        <Route
          path={"create"}
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.carrier}>
              <EditCarrierPage />
            </CanAccessPage>
          }
        />
        <Route
          path={`edit/:${ParamsNames.ID}`}
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.carrier}>
              <EditCarrierPage />
            </CanAccessPage>
          }
        />
      </Route>
      <Route path="commodity">
        <Route
          path={""}
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.commodity}>
              <CommodityPage />
            </CanAccessPage>
          }
        />
        <Route
          path={"create"}
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.commodity}>
              <EditCommodityPage />
            </CanAccessPage>
          }
        />
        <Route
          path={`edit/:${ParamsNames.ID}`}
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.commodity}>
              <EditCommodityPage />
            </CanAccessPage>
          }
        />
      </Route>
      <Route path="location">
        <Route
          path={""}
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.serviceZone}>
              <DeliveryLocationPage />
            </CanAccessPage>
          }
        />
        <Route
          path={`:${"countryId"}/regions`}
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.serviceZone}>
              <DeliveryLocationRegionPage />
            </CanAccessPage>
          }
        />
        <Route
          path={`:${"countryId"}/regions/:${"regionId"}/sub-zones`}
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.serviceZone}>
              <DeliveryLocationSubZonePage />
            </CanAccessPage>
          }
        />
        <Route
          path={"create"}
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.serviceZone}>
              <EditDeliveryLocationPage />
            </CanAccessPage>
          }
        />
        <Route
          path={`edit/:${ParamsNames.ID}`}
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.serviceZone}>
              <EditDeliveryLocationPage />
            </CanAccessPage>
          }
        />
      </Route>
      <Route path="restricted-groups">
        <Route
          path={""}
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.restrictedGroup}>
              <RestrictedGroupPage />
            </CanAccessPage>
          }
        />
      </Route>
      <Route path="coupon">
        <Route
          path={""}
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.coupon}>
              <CouponPage />
            </CanAccessPage>
          }
        />
        <Route
          path={"create"}
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.coupon}>
              <EditCouponPage />
            </CanAccessPage>
          }
        />
        <Route
          path={`edit/:${ParamsNames.ID}`}
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.coupon}>
              <EditCouponPage />
            </CanAccessPage>
          }
        />
      </Route>
      <Route path="referral">
        <Route
          path={""}
          element={
            <PageTransition>
              <CanAccessPage requirement={ACCESS_REQUIREMENTS.referralUser}>
                <ReferralPage />
              </CanAccessPage>
            </PageTransition>
          }
        />
        <Route
          path={"apply"}
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.referralUser}>
              <ApplyReferralsPage />
            </CanAccessPage>
          }
        />
      </Route>
    </Route>
  );
}

export default Index;
