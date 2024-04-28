import { lazy } from "react";

const BankContextProvider = lazy(() => import("./DataContext"));

import { BankContext } from "./DataContext";

export { BankContextProvider, BankContext };
