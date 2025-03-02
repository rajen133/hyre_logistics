import DeliveryTypeContextProvider, {
  DeliveryTypeContext,
} from "./DeliveryTypeContext";
import BadgeContextProvider, { BadgeContext } from "./BadgeContext";
import { Outlet } from "react-router-dom";

export default function () {
  return (
    <DeliveryTypeContextProvider>
      <BadgeContextProvider>
        <Outlet />
      </BadgeContextProvider>
    </DeliveryTypeContextProvider>
  );
}

export { DeliveryTypeContext, BadgeContext };
