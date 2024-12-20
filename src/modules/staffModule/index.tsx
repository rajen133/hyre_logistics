import React from "react";
import { Route } from "react-router-dom";
import { AuthWrapper } from "components";
import {
  BusinessPermissionEnum,
  ParamsStringEnum,
  RoleTypeEnum,
} from "interfaces";

import {
  AssignStaffRolePage,
  EditStaffPage,
  ImportStaffDetailsPage,
  StaffDetailsPage,
  StaffPage,
  StaffTeachingDetailsPage,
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
          <AuthWrapper
            business_permission={BusinessPermissionEnum.STAFF_VIEW}
            alsoFor={[RoleTypeEnum.LOCAL_LEVEL]}
          >
            <StaffPage />
          </AuthWrapper>
        }
      >
        <Route
          path={"assign/user-level"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.STAFF_USER_ROLE}
            >
              <AssignUserLevelModal />
            </AuthWrapper>
          }
        />
      </Route>
      <Route
        path={"create"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.STAFF_CREATE}
          >
            <EditStaffPage />
          </AuthWrapper>
        }
      />
      <Route
        path={"import"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.STAFF_IMPORT}
          >
            <ImportStaffDetailsPage />
          </AuthWrapper>
        }
      />
      <Route
        path={"teaching-details"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.STAFF_TEACHING_DETAILS}
          >
            <TeachingDetailsPage />
          </AuthWrapper>
        }
      />
      <Route
        path={"staff-teaching-details"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.STAFF_TEACHING_DETAILS}
          >
            <StaffTeachingDetailsPage />
          </AuthWrapper>
        }
      />
      <Route
        path={"assign-role"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.STAFF_USER_ROLE}
          >
            <AssignStaffRolePage />
          </AuthWrapper>
        }
      />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.STAFF_UPDATE}
          >
            <EditStaffPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`profile/:${ParamsStringEnum.ID}/*`}
        element={
          <AuthWrapper business_permission={BusinessPermissionEnum.STAFF_VIEW}>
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
