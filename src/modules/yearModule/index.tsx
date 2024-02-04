import React from "react";
import { Route } from "react-router-dom";
import { EditYearPage, YearPage } from "./pages";
import { YearContextProvider } from "./context";
import { ParamsStringEnum, PermissionEnum } from "interfaces";
import { AuthWrapper } from "components";
function Index() {
  return (
    <Route path="/setup/years" Component={YearContextProvider}>
      <Route
        path={"create"}
        element={
          <AuthWrapper permission={PermissionEnum.YEAR_CREATE}>
            <EditYearPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper permission={PermissionEnum.YEAR_UPDATE}>
            <EditYearPage />
          </AuthWrapper>
        }
      />
      <Route
        path={""}
        element={
          <AuthWrapper permission={PermissionEnum.YEAR_VIEW}>
            <YearPage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
