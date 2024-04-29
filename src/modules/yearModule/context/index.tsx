import { lazy } from "react";

const YearContextProvider = lazy(() => import("./DataContext"));

import { YearContext } from "./DataContext";

export { YearContextProvider, YearContext };
