import { lazy } from "react";

const ForumContextProvider = lazy(() => import("./DataContext"));

import { ForumContext } from "./DataContext";

export { ForumContextProvider, ForumContext };
