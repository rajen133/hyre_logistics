import React from "react";
import { Route } from "react-router-dom";
import {
  EditStaffPage,
  StaffPage,
  StaffDetailsPage,
  TeachingDetailsPage,
  ImportStaffDetailsPage,
  AssignStaffRolePage,
} from "./pages";
import { ParamsStringEnum } from "interfaces";
import {
  GeneralTab,
  DocumentTab,
  ExperienceTab,
  QualificationTrainingTab,
  HealthTab,
  ProfessionalTab,
} from "./tabs";

import { StudentContextProvider } from "./context";
import { AssignUserLevelModal } from "./modal";

function Index() {
  return (
    <Route path="/staff" Component={StudentContextProvider}>
      <Route path={""} element={<StaffPage />}>
        <Route path={"assign/user-level"} element={<AssignUserLevelModal />} />
      </Route>
      <Route path={"create"} element={<EditStaffPage />} />
      <Route path={"import"} element={<ImportStaffDetailsPage />} />
      <Route path={"teaching-details"} element={<TeachingDetailsPage />} />
      <Route path={"assign-role"} element={<AssignStaffRolePage />} />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={<EditStaffPage />}
      />
      <Route
        path={`profile/:${ParamsStringEnum.ID}/*`}
        element={<StaffDetailsPage />}
      >
        <Route path={""} element={<GeneralTab />} />
        <Route path={"health"} element={<HealthTab />} />
        <Route path={"qualification"} element={<QualificationTrainingTab />} />
        <Route path={"experience"} element={<ExperienceTab />} />
        <Route path={"document"} element={<DocumentTab />} />
        <Route path={"professional"} element={<ProfessionalTab />} />
        <Route path={"additional"} element={<HealthTab />} />
      </Route>
    </Route>
  );
}

export default Index;
