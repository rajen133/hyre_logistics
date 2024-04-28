import { lazy } from "react";

const AssignmentContextProvider = lazy(() => import("./DataContext"));
import { AssignmentContext } from "./DataContext";

export { AssignmentContextProvider, AssignmentContext };
