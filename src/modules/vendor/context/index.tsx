import VendorContextProvider, { VendorContext } from "./VendorContext";
import CourierRateContextProvider, {
  CourierRateContext,
} from "./CourierRateContext";
import { Outlet } from "react-router-dom";

export default function () {
  return (
    <VendorContextProvider>
      <CourierRateContextProvider>
        <Outlet />
      </CourierRateContextProvider>
    </VendorContextProvider>
  );
}

export { VendorContext, CourierRateContext };
