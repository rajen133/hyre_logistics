import React from "react";
import { Route } from "react-router-dom";

import { ParamsStringEnum, PermissionEnum } from "interfaces";
import { AuthWrapper } from "components";

import { EditSectionPage, SectionPage } from "./pages";
import { SectionContextProvider } from "./context";
import { AssignGradeModal } from "./modal";

function Index() {
  return (
    <Route path="/setup/sections" Component={SectionContextProvider}>
      <Route
        path={""}
        element={
          <AuthWrapper permission={PermissionEnum.SECTION_VIEW}>
            <SectionPage />
          </AuthWrapper>
        }
      >
        <Route
          path={`assign-grade/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper permission={PermissionEnum.GRADE_ASSIGN_SECTION}>
              <AssignGradeModal />
            </AuthWrapper>
          }
        />
      </Route>
      <Route
        path={"create"}
        element={
          <AuthWrapper permission={PermissionEnum.SECTION_CREATE}>
            <EditSectionPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper permission={PermissionEnum.SECTION_UPDATE}>
            <EditSectionPage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
