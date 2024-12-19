import { lazy } from "react";

const EditTenantPage = lazy(() => import("./EditTenantPage"));
const TenantPage = lazy(() => import("./TenantPage"));
const TenantDetailsPage = lazy(() => import("./TenantDetailsPage"));

export { EditTenantPage, TenantPage, TenantDetailsPage };
