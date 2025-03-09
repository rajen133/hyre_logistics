import CourierRateContextProvider, { OrderContext } from "./OrderContext";
import { Outlet } from "react-router-dom";

export default function () {
  return (
    <CourierRateContextProvider>
      <Outlet />
    </CourierRateContextProvider>
  );
}

export { OrderContext };
