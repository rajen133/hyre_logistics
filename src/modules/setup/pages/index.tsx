import { lazy } from "react";

const DeliveryTypePage = lazy(() => import("./DeliveryTypePage"));
const BadgePage = lazy(() => import("./BadgePage"));
const EditBadgePage = lazy(() => import("./EditBadgePage"));
const EditDeliveryTypePage = lazy(() => import("./EditDeliveryTypePage"));

export { DeliveryTypePage, EditDeliveryTypePage, BadgePage, EditBadgePage };
