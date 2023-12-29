import React from "react";
import { Route } from "react-router-dom";
import {
  EditStudentPage,
  StudentPage,
  StudentDetailsPage,
  ImportStudentDetailsPage,
} from "./pages";
import { StudentContextProvider } from "./context";
import {
  GeneralTab,
  AcademicHistoryTab,
  DocumentTab,
  FamilyTab,
  AdditionalTab,
} from "./tabs";
import { ParamsStringEnum } from "interfaces";

function Index() {
  return (
    <Route path="/students" Component={StudentContextProvider}>
      <Route path={""} element={<StudentPage />} />
      <Route path={"create"} element={<EditStudentPage />} />
      <Route path={"import"} element={<ImportStudentDetailsPage />} />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={<EditStudentPage />}
      />
      <Route
        path={`profile/:${ParamsStringEnum.ID}/*`}
        element={<StudentDetailsPage />}
      >
        <Route path={""} element={<GeneralTab />} />
        <Route path={"academicHistory"} element={<AcademicHistoryTab />} />
        <Route path={"family"} element={<FamilyTab />} />
        <Route path={"document"} element={<DocumentTab />} />
        <Route path={"additional"} element={<AdditionalTab />} />
      </Route>
    </Route>
  );
}

export default Index;
