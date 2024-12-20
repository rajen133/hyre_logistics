import React, { useContext } from "react";
import { Route } from "react-router-dom";
import { EditYearPage, YearPage } from "./pages";
import { YearContextProvider } from "./context";
import { ParamsStringEnum, BusinessPermissionEnum } from "interfaces";
import { AuthWrapper } from "components";
import { AppContext } from "context";
import { useAuthorizationHook } from "hooks";
function Index() {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const { isLocalLevelManaged } = useAuthorizationHook();
  return (
    <Route path="/setup/years" Component={YearContextProvider}>
      {!isLocalLevelManaged && (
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
      {!isLocalLevelManaged && (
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
