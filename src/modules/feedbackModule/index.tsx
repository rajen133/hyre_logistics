import React from "react";
import { Route } from "react-router-dom";

import { AuthWrapper } from "components";
import {
  BusinessPermissionEnum,
  ParamsStringEnum,
  RoleTypeEnum,
} from "interfaces";

import { EditFeedbackPage, FeedbackDetailsPage, FeedbackPage } from "./pages";

function Index() {
  return (
    <Route path="/feedback-suggestions">
      <Route
        path={""}
        element={
          <AuthWrapper
            onlyFor={[
              RoleTypeEnum.STUDENT,
              RoleTypeEnum.STAFF,
              RoleTypeEnum.ADMIN,
            ]}
          >
            <FeedbackPage />
          </AuthWrapper>
        }
      >
        <Route
          path={`details/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              onlyFor={[
                RoleTypeEnum.STUDENT,
                RoleTypeEnum.STAFF,
                RoleTypeEnum.ADMIN,
              ]}
            >
              <FeedbackDetailsPage />
            </AuthWrapper>
          }
        />
      </Route>
      <Route
        path={"create"}
        element={
          <AuthWrapper
            onlyFor={[
              RoleTypeEnum.STUDENT,
              RoleTypeEnum.STAFF,
              RoleTypeEnum.ADMIN,
            ]}
          >
            <EditFeedbackPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper
            onlyFor={[
              RoleTypeEnum.STUDENT,
              RoleTypeEnum.STAFF,
              RoleTypeEnum.ADMIN,
            ]}
          >
            <EditFeedbackPage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
