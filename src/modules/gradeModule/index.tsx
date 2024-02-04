import React from "react";
import { Route } from "react-router-dom";
import { ParamsStringEnum, PermissionEnum } from "interfaces";

import {
  EditGradePage,
  GradePage,
  AssignSubjectPage,
  LevelPage,
  EditLevelPage,
  StreamPage,
  EditStreamPage,
} from "./pages";
import ContextProvider from "./context";
import { AssignSectionModal, ReplicateSubjectModal } from "./modal";
import { AuthWrapper } from "components";

function Index() {
  return (
    <Route path="/setup" Component={ContextProvider}>
      <Route path={"grades"}>
        <Route
          path={""}
          element={
            <AuthWrapper permission={PermissionEnum.GRADE_VIEW}>
              <GradePage />
            </AuthWrapper>
          }
        >
          <Route
            path={`assign-section/:${ParamsStringEnum.ID}`}
            element={
              <AuthWrapper permission={PermissionEnum.GRADE_ASSIGN_SECTION}>
                <AssignSectionModal />
              </AuthWrapper>
            }
          />
          <Route
            path={`replicate-subjects`}
            element={
              <AuthWrapper permission={PermissionEnum.GRADE_ASSIGN_SUBJECT}>
                <ReplicateSubjectModal />
              </AuthWrapper>
            }
          />
        </Route>
        <Route
          path={"create"}
          element={
            <AuthWrapper permission={PermissionEnum.GRADE_CREATE}>
              <EditGradePage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper permission={PermissionEnum.GRADE_UPDATE}>
              <EditGradePage />
            </AuthWrapper>
          }
        />
        <Route
          path={"assign-subjects"}
          element={
            <AuthWrapper permission={PermissionEnum.GRADE_ASSIGN_SUBJECT}>
              <AssignSubjectPage />
            </AuthWrapper>
          }
        />
      </Route>{" "}
      <Route path={"levels"}>
        <Route
          path={""}
          element={
            <AuthWrapper permission={PermissionEnum.LEVEL_VIEW}>
              <LevelPage />
            </AuthWrapper>
          }
        />
        <Route
          path={"create"}
          element={
            <AuthWrapper permission={PermissionEnum.LEVEL_CREATE}>
              <EditLevelPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper permission={PermissionEnum.LEVEL_UPDATE}>
              <EditLevelPage />
            </AuthWrapper>
          }
        />
      </Route>
      <Route path={"streams"}>
        <Route
          path={""}
          element={
            <AuthWrapper permission={PermissionEnum.STREAM_VIEW}>
              <StreamPage />
            </AuthWrapper>
          }
        />
        <Route
          path={"create"}
          element={
            <AuthWrapper permission={PermissionEnum.STREAM_CREATE}>
              <EditStreamPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper permission={PermissionEnum.STREAM_UPDATE}>
              <EditStreamPage />
            </AuthWrapper>
          }
        />
      </Route>
    </Route>
  );
}

export default Index;
