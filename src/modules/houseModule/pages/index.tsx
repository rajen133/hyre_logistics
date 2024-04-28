import { lazy } from "react";

const EditHousePage = lazy(() => import("./EditHousePage"));
const HousePage = lazy(() => import("./HousePage"));

export { HousePage, EditHousePage };
