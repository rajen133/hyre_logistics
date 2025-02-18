import { lazy } from "react";

const EditFeedbackPage = lazy(() => import("./EditFeedbackPage"));
const FeedbackPage = lazy(() => import("./FeedbackPage"));
const FeedbackDetailsPage = lazy(() => import("./FeedbackDetailsPage"));

export { FeedbackPage, EditFeedbackPage, FeedbackDetailsPage };
