import DeliveryTypeContextProvider, {
  DeliveryTypeContext,
} from "./DeliveryTypeContext";
import BadgeContextProvider, { BadgeContext } from "./BadgeContext";
import CouponContextProvider, { CouponContext } from "./CouponContext";
import ReferralContextProvider, { ReferralContext } from "./ReferralContext";
import UserContextProvider, { UserContext } from "./UserContext";
import CustomerContextProvider, { CustomerContext } from "./CustomerContext";
import CommodityContextProvider, { CommodityContext } from "./CommodityContext";
import { Outlet } from "react-router-dom";

export default function () {
  return (
    <DeliveryTypeContextProvider>
      <CouponContextProvider>
        <BadgeContextProvider>
          <ReferralContextProvider>
            <UserContextProvider>
              <CustomerContextProvider>
                <CommodityContextProvider>
                  <Outlet />
                </CommodityContextProvider>
              </CustomerContextProvider>
            </UserContextProvider>
          </ReferralContextProvider>
        </BadgeContextProvider>
      </CouponContextProvider>
    </DeliveryTypeContextProvider>
  );
}

export {
  CommodityContext,
  CustomerContext,
  DeliveryTypeContext,
  BadgeContext,
  CouponContext,
  ReferralContext,
  UserContext,
};
