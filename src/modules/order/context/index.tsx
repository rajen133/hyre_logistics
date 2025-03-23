import CourierRateContextProvider, { OrderContext } from "./OrderContext";
import ActivityContextProvider, { ActivityContext } from "./ActivityContext";
import SupportContextProvider, { SupportContext } from "./SupportContext";
import { Outlet } from "react-router-dom";

export default function () {
  return (
    <CourierRateContextProvider>
      <SupportContextProvider>
        <ActivityContextProvider>
          <Outlet />
        </ActivityContextProvider>
      </SupportContextProvider>
    </CourierRateContextProvider>
  );
}

export { OrderContext, ActivityContext, SupportContext };
