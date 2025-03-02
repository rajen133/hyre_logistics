import VendorContextProvider, { VendorContext } from "./VendorContext";
import { Outlet } from "react-router-dom";

export default function () {
  return (
    <VendorContextProvider>
      <Outlet />
    </VendorContextProvider>
  );
}

export { VendorContext };
