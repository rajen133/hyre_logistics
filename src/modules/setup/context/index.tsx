import DeliveryTypeContextProvider, { DeliveryTypeContext } from "./DeliveryTypeContext";
import BadgeContextProvider, { BadgeContext } from "./BadgeContext";
import CarrierContextProvider, { CarrierContext } from "./CarrierContext";
import CouponContextProvider, { CouponContext } from "./CouponContext";
import ReferralContextProvider, { ReferralContext } from "./ReferralContext";
import UserContextProvider, { UserContext } from "./UserContext";
import CommodityContextProvider, { CommodityContext } from "./CommodityContext";
import DeliveryLocationContextProvider, {
  DeliveryLocationContext,
} from "./DeliveryLocationContext";
import RestrictedGroupContextProvider, { RestrictedGroupContext } from "./RestrictedGroupContext";
import RoleContextProvider, { RoleContext } from "./RoleContext";
import { Outlet } from "react-router-dom";

export default function () {
  return (
    <RoleContextProvider>
      <DeliveryTypeContextProvider>
        <CouponContextProvider>
          <BadgeContextProvider>
            <CarrierContextProvider>
              <ReferralContextProvider>
                <UserContextProvider>
                  <CommodityContextProvider>
                    <DeliveryLocationContextProvider>
                      <RestrictedGroupContextProvider>
                        <Outlet />
                      </RestrictedGroupContextProvider>
                    </DeliveryLocationContextProvider>
                  </CommodityContextProvider>
                </UserContextProvider>
              </ReferralContextProvider>
            </CarrierContextProvider>
          </BadgeContextProvider>
        </CouponContextProvider>
      </DeliveryTypeContextProvider>
    </RoleContextProvider>
  );
}

export {
  CommodityContext,
  DeliveryLocationContext,
  DeliveryTypeContext,
  BadgeContext,
  CarrierContext,
  CouponContext,
  ReferralContext,
  RoleContext,
  UserContext,
  RestrictedGroupContext,
};
