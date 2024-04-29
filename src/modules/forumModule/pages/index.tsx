import { lazy } from "react";

const ForumPage = lazy(() => import("./ForumPage"));
const ForumDetailsPage = lazy(() => import("./ForumDetailsPage"));
const EditForumPage = lazy(() => import("./EditForumPage"));

export { ForumDetailsPage, EditForumPage, ForumPage };
