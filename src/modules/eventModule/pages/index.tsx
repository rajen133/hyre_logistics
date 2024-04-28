import { lazy } from "react";

const EditEventPage = lazy(() => import("./EditEventPage"));
const EventPage = lazy(() => import("./EventPage"));

export { EditEventPage, EventPage };
