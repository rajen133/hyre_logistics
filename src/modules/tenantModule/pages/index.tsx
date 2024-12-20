import { lazy } from "react";

const EditTenantPage = lazy(() => import("./EditTenantPage"));
const TenantPage = lazy(() => import("./TenantPage"));
const TenantDetailsPage = lazy(() => import("./TenantDetailsPage"));
const SchoolPage = lazy(() => import("./SchoolPage"));

export { EditTenantPage, TenantPage, TenantDetailsPage, SchoolPage };
