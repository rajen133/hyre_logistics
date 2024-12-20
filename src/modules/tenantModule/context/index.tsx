import TenantContextProvider, { TenantContext } from "./TenantContext";
import SchoolContextProvider, { SchoolContext } from "./SchoolContext";
import { Outlet } from "react-router-dom";

const ContextProvider = () => {
  return (
    <TenantContextProvider>
      <SchoolContextProvider>
        <Outlet />
      </SchoolContextProvider>
    </TenantContextProvider>
  );
};

export default ContextProvider;
export {
  TenantContextProvider,
  SchoolContextProvider,
  SchoolContext,
  TenantContext,
};
