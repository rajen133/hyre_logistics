import { lazy } from "react";

const EditStudentPage = lazy(() => import("./EditStudentPage"));
const StudentPage = lazy(() => import("./StudentPage"));
const StudentDetailsPage = lazy(() => import("./StudentDetailsPage"));
const ImportStudentDetailsPage = lazy(
  () => import("./ImportStudentDetailsPage"),
);
const AssignStudentRollNumberPage = lazy(
  () => import("./AssignStudentRollNumberPage"),
);
const AssignOptionalSubjectPage = lazy(
  () => import("./AssignOptionalSubjectPage"),
);
const CardPage = lazy(() => import("./CardPage"));

export {
  EditStudentPage,
  StudentPage,
  CardPage,
  StudentDetailsPage,
  ImportStudentDetailsPage,
  AssignStudentRollNumberPage,
  AssignOptionalSubjectPage,
};
