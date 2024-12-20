import React, { useContext } from "react";
import { Route } from "react-router-dom";
import { ParamsStringEnum, BusinessPermissionEnum } from "interfaces";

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
import { AppContext } from "context";
import { useAuthorizationHook } from "hooks";

function Index() {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const { isLocalLevelManaged } = useAuthorizationHook();

  return (
    <Route path="/setup" Component={ContextProvider}>
      <Route path={"grades"}>
        <Route
          path={""}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.GRADE_VIEW}
            >
              <GradePage />
            </AuthWrapper>
          }
        >
          <Route
            path={`assign-section/:${ParamsStringEnum.ID}`}
            element={
              <AuthWrapper
                business_permission={
                  BusinessPermissionEnum.GRADE_ASSIGN_SECTION
                }
              >
                <AssignSectionModal />
              </AuthWrapper>
            }
          />
          <Route
            path={`replicate-subjects`}
            element={
              <AuthWrapper
                business_permission={
                  BusinessPermissionEnum.GRADE_ASSIGN_SUBJECT
                }
              >
                <ReplicateSubjectModal />
              </AuthWrapper>
            }
          />
        </Route>
        {!isLocalLevelManaged && (
          <Route
            path={"create"}
            element={
              <AuthWrapper
                business_permission={BusinessPermissionEnum.GRADE_CREATE}
              >
                <EditGradePage />
              </AuthWrapper>
            }
          />
        )}
        {!isLocalLevelManaged && (
          <Route
            path={`edit/:${ParamsStringEnum.ID}`}
            element={
              <AuthWrapper
                business_permission={BusinessPermissionEnum.GRADE_UPDATE}
              >
                <EditGradePage />
              </AuthWrapper>
            }
          />
        )}
        <Route
          path={"assign-subjects"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.GRADE_ASSIGN_SUBJECT}
            >
              <AssignSubjectPage />
            </AuthWrapper>
          }
        />
      </Route>{" "}
      <Route path={"levels"}>
        <Route
          path={""}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.LEVEL_VIEW}
            >
              <LevelPage />
            </AuthWrapper>
          }
        />
        <Route
          path={"create"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.LEVEL_CREATE}
            >
              <EditLevelPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.LEVEL_UPDATE}
            >
              <EditLevelPage />
            </AuthWrapper>
          }
        />
      </Route>
      <Route path={"streams"}>
        <Route
          path={""}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.STREAM_VIEW}
            >
              <StreamPage />
            </AuthWrapper>
          }
        />
        <Route
          path={"create"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.STREAM_CREATE}
            >
              <EditStreamPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.STREAM_UPDATE}
            >
              <EditStreamPage />
            </AuthWrapper>
          }
        />
      </Route>
    </Route>
  );
}

export default Index;
