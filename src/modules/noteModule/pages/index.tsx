import { lazy } from "react";

const EditNotePage = lazy(() => import("./EditNotePage"));
const NotePage = lazy(() => import("./NotePage"));
const NoteDetailsPage = lazy(() => import("./NoteDetailsPage"));

export { EditNotePage, NotePage, NoteDetailsPage };
