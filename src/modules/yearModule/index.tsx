import React, { useContext } from "react";
import { Route } from "react-router-dom";
import { EditYearPage, YearPage } from "./pages";
import { YearContextProvider } from "./context";
import { ParamsStringEnum, BusinessPermissionEnum } from "interfaces";
import { AuthWrapper } from "components";
import { AppContext } from "context";
function Index() {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  return (
    <Route path="/setup/years" Component={YearContextProvider}>
      {!profileDetails?.local_level_managed && (
        <Route
          path={"create"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.YEAR_CREATE}
            >
              <EditYearPage />
            </AuthWrapper>
          }
        />
      )}
      {!profileDetails?.local_level_managed && (
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.YEAR_UPDATE}
            >
              <EditYearPage />
            </AuthWrapper>
          }
        />
      )}
      <Route
        path={""}
        element={
          <AuthWrapper business_permission={BusinessPermissionEnum.YEAR_VIEW}>
            <YearPage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
