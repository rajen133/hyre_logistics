import CourierRateContextProvider, { OrderContext } from "./OrderContext";
import ActivityContextProvider, { ActivityContext } from "./ActivityContext";
import { Outlet } from "react-router-dom";

export default function () {
  return (
    <CourierRateContextProvider>
      <ActivityContextProvider>
        <Outlet />
      </ActivityContextProvider>
    </CourierRateContextProvider>
  );
}

export { OrderContext, ActivityContext };
