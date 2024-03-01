import React from "react";
import { Route } from "react-router-dom";
import {
  EditStudentPage,
  StudentPage,
  StudentDetailsPage,
  ImportStudentDetailsPage,
  AssignStudentRollNumberPage,
  AssignOptionalSubjectPage,
} from "./pages";
import { StudentContextProvider } from "./context";
import {
  GeneralTab,
  AcademicHistoryTab,
  DocumentTab,
  FamilyTab,
  AdditionalTab,
} from "./tabs";
import { ParamsStringEnum, BusinessPermissionEnum } from "interfaces";
import { AuthWrapper } from "components";

function Index() {
  return (
    <Route path="/students" Component={StudentContextProvider}>
      <Route
        path={""}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.STUDENT_VIEW}
          >
            <StudentPage />
          </AuthWrapper>
        }
      />
      <Route
        path={"create"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.STUDENT_CREATE}
          >
            <EditStudentPage />
          </AuthWrapper>
        }
      />
      <Route
        path={"assign-roll"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.STUDENT_UPDATE}
          >
            <AssignStudentRollNumberPage />
          </AuthWrapper>
        }
      />
      <Route
        path={"assign-optional-subject"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.STUDENT_UPDATE}
          >
            <AssignOptionalSubjectPage />
          </AuthWrapper>
        }
      />
      <Route
        path={"import"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.STUDENT_IMPORT}
          >
            <ImportStudentDetailsPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.STUDENT_UPDATE}
          >
            <EditStudentPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`profile/:${ParamsStringEnum.ID}/*`}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.STUDENT_VIEW}
          >
            <StudentDetailsPage />
          </AuthWrapper>
        }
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
