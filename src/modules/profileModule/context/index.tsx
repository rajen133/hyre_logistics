import { lazy } from "react";

const DataContextProvider = lazy(() => import("./DataContext"));

import { DataContext } from "./DataContext";

export { DataContextProvider, DataContext };
