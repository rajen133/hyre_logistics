import DeliveryTypeContextProvider, {
  DeliveryTypeContext,
} from "./DeliveryTypeContext";
import { Outlet } from "react-router-dom";

export default function () {
  return (
    <DeliveryTypeContextProvider>
      <Outlet />
    </DeliveryTypeContextProvider>
  );
}

export { DeliveryTypeContext };
