import React from "react";
import { Route } from "react-router-dom";
import {
  AssignOptionalSubjectPage,
  AssignStudentRollNumberPage,
  CardPage,
  EditStudentPage,
  ImportStudentDetailsPage,
  StudentDetailsPage,
  StudentPage,
} from "./pages";
import { StudentContextProvider } from "./context";
import {
  AcademicHistoryGraphTab,
  AcademicHistoryTab,
  AdditionalTab,
  DocumentTab,
  FamilyTab,
  GeneralTab,
  StudentAdmitCardTab,
  StudentIdCardTab,
} from "./tabs";
import {
  BusinessPermissionEnum,
  ParamsStringEnum,
  RoleTypeEnum,
} from "interfaces";
import { AuthWrapper } from "components";

function Index() {
  return (
    <Route path="/students" Component={StudentContextProvider}>
      <Route
        path={"card"}
        element={
          <AuthWrapper onlyFor={RoleTypeEnum.STUDENT}>
            <CardPage />
          </AuthWrapper>
        }
      >
        <Route path={""} element={<StudentIdCardTab />} />
        <Route path={"admit-card"} element={<StudentAdmitCardTab />} />
      </Route>
      <Route
        path={""}
        element={
          <AuthWrapper
            alsoFor={[RoleTypeEnum.LOCAL_LEVEL]}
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
        path={"edit-profile"}
        element={
          <AuthWrapper onlyFor={RoleTypeEnum.STUDENT}>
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
        <Route
          path={"academicHistoryGraph"}
          element={<AcademicHistoryGraphTab />}
        />

        <Route path={"family"} element={<FamilyTab />} />
        <Route path={"document"} element={<DocumentTab />} />
        <Route path={"additional"} element={<AdditionalTab />} />
      </Route>
    </Route>
  );
}

export default Index;
