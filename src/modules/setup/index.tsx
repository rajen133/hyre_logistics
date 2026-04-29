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
import { AccessPolicyEnum, ParamsNames } from "interfaces";
import { CanAccessPage, PageTransition } from "components";

function Index() {
  return (
    <Route path={"setup/"} element={<ContextProvider />}>
      <Route path="delivery-type">
        <Route
          path={""}
          element={
            <CanAccessPage requirement={AccessPolicyEnum.DELIVERY_TYPE}>
              <DeliveryTypePage />
            </CanAccessPage>
          }
        />

        <Route
          path={"create"}
          element={
            <CanAccessPage requirement={AccessPolicyEnum.DELIVERY_TYPE}>
              <EditDeliveryTypePage />
            </CanAccessPage>
          }
        />
        <Route
          path="kyc"
          element={
            <CanAccessPage requirement={AccessPolicyEnum.REFERRAL_MANAGEMENT}>
              <ReferralPage />
            </CanAccessPage>
          }
        />
        <Route />
        <Route
          path={`edit/:${ParamsNames.ID}`}
          element={
            <CanAccessPage requirement={AccessPolicyEnum.DELIVERY_TYPE}>
              <EditDeliveryTypePage />
            </CanAccessPage>
          }
        />
      </Route>
      <Route path="users">
        <Route
          index
          element={
            <CanAccessPage requirement={AccessPolicyEnum.USER_MANAGEMENT}>
              <UserPage />
            </CanAccessPage>
          }
        />

        <Route
          path="create"
          element={
            <CanAccessPage requirement={AccessPolicyEnum.CREATE_USER}>
              <EditUserForm />
            </CanAccessPage>
          }
        />

        <Route
          path={`edit/:${ParamsNames.ID}`}
          element={
            <CanAccessPage requirement={AccessPolicyEnum.MANAGE_USERS}>
              <EditUserForm />
            </CanAccessPage>
          }
        />
      </Route>

      <Route
        path="roles"
        element={
          <CanAccessPage requirement={AccessPolicyEnum.ROLE_MANAGEMENT}>
            <RolePage />
          </CanAccessPage>
        }
      />
      <Route
        path="roles/create"
        element={
          <CanAccessPage requirement={AccessPolicyEnum.ROLE_MANAGEMENT}>
            <RoleEditorPage />
          </CanAccessPage>
        }
      />
      <Route
        path={`roles/view/:${ParamsNames.ID}`}
        element={
          <CanAccessPage requirement={AccessPolicyEnum.READ_ROLE_DETAIL}>
            <RoleEditorPage />
          </CanAccessPage>
        }
      />
      <Route
        path={`roles/edit/:${ParamsNames.ID}`}
        element={
          <CanAccessPage requirement={AccessPolicyEnum.UPDATE_ROLE}>
            <RoleEditorPage />
          </CanAccessPage>
        }
      />

      <Route
        path={`settings`}
        element={
          <CanAccessPage requirement={AccessPolicyEnum.SYSTEM_SETTINGS}>
            <EditSettingPage />
          </CanAccessPage>
        }
      />
      <Route
        path={`audit-log`}
        element={
          <CanAccessPage requirement={AccessPolicyEnum.AUDIT_LOG}>
            <AuditLogPage />
          </CanAccessPage>
        }
      />
      <Route
        path={`customers`}
        element={
          <CanAccessPage requirement={AccessPolicyEnum.CUSTOMER_MANAGEMENT}>
            <CustomerPage />
          </CanAccessPage>
        }
      />
      <Route path="badge">
        <Route
          path={""}
          element={
            <CanAccessPage requirement={AccessPolicyEnum.BADGE}>
              <BadgePage />
            </CanAccessPage>
          }
        />
        <Route
          path={"create"}
          element={
            <CanAccessPage requirement={AccessPolicyEnum.BADGE}>
              <EditBadgePage />
            </CanAccessPage>
          }
        />
        <Route
          path={`edit/:${ParamsNames.ID}`}
          element={
            <CanAccessPage requirement={AccessPolicyEnum.BADGE}>
              <EditBadgePage />
            </CanAccessPage>
          }
        />
      </Route>
      <Route path="carrier">
        <Route
          path={""}
          element={
            <CanAccessPage requirement={AccessPolicyEnum.CARRIER}>
              <CarrierPage />
            </CanAccessPage>
          }
        />
        <Route
          path={"create"}
          element={
            <CanAccessPage requirement={AccessPolicyEnum.CARRIER}>
              <EditCarrierPage />
            </CanAccessPage>
          }
        />
        <Route
          path={`edit/:${ParamsNames.ID}`}
          element={
            <CanAccessPage requirement={AccessPolicyEnum.CARRIER}>
              <EditCarrierPage />
            </CanAccessPage>
          }
        />
      </Route>
      <Route path="commodity">
        <Route
          path={""}
          element={
            <CanAccessPage requirement={AccessPolicyEnum.COMMODITY}>
              <CommodityPage />
            </CanAccessPage>
          }
        />
        <Route
          path={"create"}
          element={
            <CanAccessPage requirement={AccessPolicyEnum.COMMODITY}>
              <EditCommodityPage />
            </CanAccessPage>
          }
        />
        <Route
          path={`edit/:${ParamsNames.ID}`}
          element={
            <CanAccessPage requirement={AccessPolicyEnum.COMMODITY}>
              <EditCommodityPage />
            </CanAccessPage>
          }
        />
      </Route>
      <Route path="location">
        <Route
          path={""}
          element={
            <CanAccessPage requirement={AccessPolicyEnum.SERVICE_ZONE}>
              <DeliveryLocationPage />
            </CanAccessPage>
          }
        />
        <Route
          path={`:${"countryId"}/regions`}
          element={
            <CanAccessPage requirement={AccessPolicyEnum.SERVICE_ZONE}>
              <DeliveryLocationRegionPage />
            </CanAccessPage>
          }
        />
        <Route
          path={`:${"countryId"}/regions/:${"regionId"}/sub-zones`}
          element={
            <CanAccessPage requirement={AccessPolicyEnum.SERVICE_ZONE}>
              <DeliveryLocationSubZonePage />
            </CanAccessPage>
          }
        />
        <Route
          path={"create"}
          element={
            <CanAccessPage requirement={AccessPolicyEnum.SERVICE_ZONE}>
              <EditDeliveryLocationPage />
            </CanAccessPage>
          }
        />
        <Route
          path={`edit/:${ParamsNames.ID}`}
          element={
            <CanAccessPage requirement={AccessPolicyEnum.SERVICE_ZONE}>
              <EditDeliveryLocationPage />
            </CanAccessPage>
          }
        />
      </Route>
      <Route path="restricted-groups">
        <Route
          path={""}
          element={
            <CanAccessPage requirement={AccessPolicyEnum.RESTRICTED_GROUP}>
              <RestrictedGroupPage />
            </CanAccessPage>
          }
        />
      </Route>
      <Route path="coupon">
        <Route
          path={""}
          element={
            <CanAccessPage requirement={AccessPolicyEnum.COUPON}>
              <CouponPage />
            </CanAccessPage>
          }
        />
        <Route
          path={"create"}
          element={
            <CanAccessPage requirement={AccessPolicyEnum.COUPON}>
              <EditCouponPage />
            </CanAccessPage>
          }
        />
        <Route
          path={`edit/:${ParamsNames.ID}`}
          element={
            <CanAccessPage requirement={AccessPolicyEnum.COUPON}>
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
              <CanAccessPage requirement={AccessPolicyEnum.REFERRAL_USER}>
                <ReferralPage />
              </CanAccessPage>
            </PageTransition>
          }
        />
        <Route
          path={"apply"}
          element={
            <CanAccessPage requirement={AccessPolicyEnum.REFERRAL_USER}>
              <ApplyReferralsPage />
            </CanAccessPage>
          }
        />
      </Route>
    </Route>
  );
}

export default Index;
