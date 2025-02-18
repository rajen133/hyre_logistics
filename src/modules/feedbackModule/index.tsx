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
            alsoFor={RoleTypeEnum.STUDENT}
            business_permission={BusinessPermissionEnum.NOTES_VIEW} // TODO: update permission
          >
            <FeedbackPage />
          </AuthWrapper>
        }
      >
        <Route
          path={`details/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              alsoFor={RoleTypeEnum.STUDENT}
              business_permission={BusinessPermissionEnum.NOTES_VIEW} // TODO: update permission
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
            alsoFor={RoleTypeEnum.STUDENT}
            business_permission={BusinessPermissionEnum.NOTES_CREATE} // TODO: update permission
          >
            <EditFeedbackPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper
            alsoFor={RoleTypeEnum.STUDENT}
            business_permission={BusinessPermissionEnum.NOTES_UPDATE} // TODO: update permission
          >
            <EditFeedbackPage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
