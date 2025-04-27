import ActivityContextProvider, { ActivityContext } from "./ActivityContext";
import SupportContextProvider, { SupportContext } from "./SupportContext";
import { Outlet } from "react-router-dom";

export default function () {
  return (
    <SupportContextProvider>
      <ActivityContextProvider>
        <Outlet />
      </ActivityContextProvider>
    </SupportContextProvider>
  );
}

export { ActivityContext, SupportContext };
