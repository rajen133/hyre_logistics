import DeliveryTypeContextProvider, {
  DeliveryTypeContext,
} from "./DeliveryTypeContext";
import BadgeContextProvider, { BadgeContext } from "./BadgeContext";
import CouponContextProvider, { CouponContext } from "./CouponContext";
import ReferralContextProvider, { ReferralContext } from "./ReferralContext";
import { Outlet } from "react-router-dom";

export default function () {
  return (
    <DeliveryTypeContextProvider>
      <CouponContextProvider>
        <BadgeContextProvider>
          <ReferralContextProvider>
            <Outlet />
          </ReferralContextProvider>
        </BadgeContextProvider>
      </CouponContextProvider>
    </DeliveryTypeContextProvider>
  );
}

export { DeliveryTypeContext, BadgeContext, CouponContext, ReferralContext };
