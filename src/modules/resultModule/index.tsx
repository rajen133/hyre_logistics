import React from "react";
import { Route } from "react-router-dom";

import { EditResultPage, MarksheetPage, ResultPublishPage } from "./pages";
import ContextProvider from "./context";
import { AuthWrapper } from "components";
import { PermissionEnum } from "interfaces";

function Index() {
  return (
    <Route path="/result" Component={ContextProvider}>
      <Route
        path={"create"}
        element={
          <AuthWrapper permission={PermissionEnum.RESULT_GRADE_WISE_MARKS}>
            <EditResultPage />
          </AuthWrapper>
        }
      />
      <Route
        path={"marksheet"}
        element={
          <AuthWrapper permission={PermissionEnum.MARKSHEET_GRADE_WISE_MARKS}>
            <MarksheetPage />
          </AuthWrapper>
        }
      />
      <Route path={"publish"} element={<ResultPublishPage />} />
    </Route>
  );
}

export default Index;
