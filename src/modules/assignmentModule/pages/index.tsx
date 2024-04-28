import { lazy } from "react";

const EditAssignmentPage = lazy(() => import("./EditAssignmentPage"));
const AssignmentPage = lazy(() => import("./AssignmentPage"));
const AssignmentDetailsPage = lazy(() => import("./AssignmentDetailsPage"));

export { EditAssignmentPage, AssignmentPage, AssignmentDetailsPage };
