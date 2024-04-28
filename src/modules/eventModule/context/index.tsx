import { lazy } from "react";

const EventContextProvider = lazy(() => import("./DataContext"));

import { EventContext } from "./DataContext";

export { EventContextProvider, EventContext };
