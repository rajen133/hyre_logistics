import { lazy } from "react";

const SectionContextProvider = lazy(() => import("./DataContext"));

import { SectionContext } from "./DataContext";

export { SectionContextProvider, SectionContext };
