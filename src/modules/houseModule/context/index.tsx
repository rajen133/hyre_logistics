import { lazy } from "react";

const HouseContextProvider = lazy(() => import("./DataContext"));

import { HouseContext } from "./DataContext";

export { HouseContextProvider, HouseContext };
