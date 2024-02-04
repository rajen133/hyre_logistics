import React from "react";
import { Route } from "react-router-dom";
import { AuthWrapper } from "components";
import { ParamsStringEnum, PermissionEnum } from "interfaces";

import {
  AssignStaffRolePage,
  EditStaffPage,
  ImportStaffDetailsPage,
  StaffDetailsPage,
  StaffPage,
  TeachingDetailsPage,
} from "./pages";
import {
  DocumentTab,
  ExperienceTab,
  GeneralTab,
  HealthTab,
  ProfessionalTab,
  QualificationTrainingTab,
} from "./tabs";

import { StudentContextProvider } from "./context";
import { AssignUserLevelModal } from "./modal";

function Index() {
  return (
    <Route path="/staff" Component={StudentContextProvider}>
      <Route
        path={""}
        element={
          <AuthWrapper permission={PermissionEnum.STAFF_VIEW}>
            <StaffPage />
          </AuthWrapper>
        }
      >
        <Route
          path={"assign/user-level"}
          element={
            <AuthWrapper permission={PermissionEnum.STAFF_USER_ROLE}>
              <AssignUserLevelModal />
            </AuthWrapper>
          }
        />
      </Route>
      <Route
        path={"create"}
        element={
          <AuthWrapper permission={PermissionEnum.STAFF_CREATE}>
            <EditStaffPage />
          </AuthWrapper>
        }
      />
      <Route
        path={"import"}
        element={
          <AuthWrapper permission={PermissionEnum.STAFF_IMPORT}>
            <ImportStaffDetailsPage />
          </AuthWrapper>
        }
      />
      <Route
        path={"teaching-details"}
        element={
          <AuthWrapper permission={PermissionEnum.STAFF_TEACHING_DETAILS}>
            <TeachingDetailsPage />{" "}
          </AuthWrapper>
        }
      />
      <Route
        path={"assign-role"}
        element={
          <AuthWrapper permission={PermissionEnum.STAFF_USER_ROLE}>
            <AssignStaffRolePage />
          </AuthWrapper>
        }
      />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper permission={PermissionEnum.STAFF_UPDATE}>
            <EditStaffPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`profile/:${ParamsStringEnum.ID}/*`}
        element={
          <AuthWrapper permission={PermissionEnum.STAFF_VIEW}>
            <StaffDetailsPage />
          </AuthWrapper>
        }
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
