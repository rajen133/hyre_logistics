import { lazy } from "react";

const StudentContextProvider = lazy(() => import("./DataContext"));

import { StudentContext } from "./DataContext";

export { StudentContextProvider, StudentContext };
