import { lazy } from "react";

const EditGradePage = lazy(() => import("./EditGradePage"));
const GradePage = lazy(() => import("./GradePage"));
const LevelPage = lazy(() => import("./LevelPage"));
const EditLevelPage = lazy(() => import("./EditLevelPage"));
const StreamPage = lazy(() => import("./StreamPage"));
const EditStreamPage = lazy(() => import("./EditStreamPage"));
const AssignSubjectPage = lazy(() => import("./AssignSubjectPage"));
const RoutinePage = lazy(() => import("./RoutinePage"));
const EditRoutinePage = lazy(() => import("./EditRoutinePage"));

export {
  EditRoutinePage,
  RoutinePage,
  EditGradePage,
  GradePage,
  AssignSubjectPage,
  LevelPage,
  EditLevelPage,
  StreamPage,
  EditStreamPage,
};
