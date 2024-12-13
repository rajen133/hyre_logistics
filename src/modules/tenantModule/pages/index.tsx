import { lazy } from "react";

const EditTenantPage = lazy(() => import("./EditTenantPage"));
const TenantPage = lazy(() => import("./TenantPage"));

export { EditTenantPage, TenantPage };
