import { lazy } from "react";

const NotesContextProvider = lazy(() => import("./DataContext"));

import { NotesContext } from "./DataContext";

export { NotesContextProvider, NotesContext };
