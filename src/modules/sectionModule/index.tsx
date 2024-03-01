import React from "react";
import { Route } from "react-router-dom";

import { ParamsStringEnum, BusinessPermissionEnum } from "interfaces";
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
          <AuthWrapper
            business_permission={BusinessPermissionEnum.SECTION_VIEW}
          >
            <SectionPage />
          </AuthWrapper>
        }
      >
        <Route
          path={`assign-grade/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.GRADE_ASSIGN_SECTION}
            >
              <AssignGradeModal />
            </AuthWrapper>
          }
        />
      </Route>
      <Route
        path={"create"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.SECTION_CREATE}
          >
            <EditSectionPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.SECTION_UPDATE}
          >
            <EditSectionPage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
