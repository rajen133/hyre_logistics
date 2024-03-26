import React from "react";
import { Route } from "react-router-dom";

import { AuthWrapper } from "components";
import {
  BusinessPermissionEnum,
  ParamsStringEnum,
  RoleTypeEnum,
} from "interfaces";

import { NoteDetailsPage, NotePage, EditNotePage } from "./pages";
import { NoteDetailsTab } from "./tabs";
import { NotesContextProvider } from "./context";

function Index() {
  return (
    <Route path="/notes" Component={NotesContextProvider}>
      <Route
        path={""}
        element={
          <AuthWrapper
            alsoFor={RoleTypeEnum.STUDENT}
            business_permission={BusinessPermissionEnum.NOTES_VIEW}
          >
            <NotePage />
          </AuthWrapper>
        }
      />
      <Route
        path={`details/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper
            alsoFor={RoleTypeEnum.STUDENT}
            business_permission={BusinessPermissionEnum.NOTES_VIEW}
          >
            <NoteDetailsPage />
          </AuthWrapper>
        }
      >
        <Route
          path={""}
          element={
            <AuthWrapper
              alsoFor={RoleTypeEnum.STUDENT}
              business_permission={BusinessPermissionEnum.NOTES_VIEW}
            >
              <NoteDetailsTab />
            </AuthWrapper>
          }
        />{" "}
      </Route>
      <Route
        path={"create"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.NOTES_CREATE}
          >
            <EditNotePage />
          </AuthWrapper>
        }
      />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.NOTES_UPDATE}
          >
            <EditNotePage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
