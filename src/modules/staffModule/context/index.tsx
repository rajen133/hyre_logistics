import { lazy } from "react";

const StudentContextProvider = lazy(() => import("./DataContext"));

import { StaffContext } from "./DataContext";

export { StudentContextProvider, StaffContext };
