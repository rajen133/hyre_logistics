import { lazy } from "react";

const SubjectContextProvider = lazy(() => import("./DataContext"));

import { SubjectContext } from "./DataContext";

export { SubjectContextProvider, SubjectContext };
