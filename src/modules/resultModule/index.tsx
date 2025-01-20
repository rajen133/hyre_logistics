import React from "react";
import { Route } from "react-router-dom";

import {
  EditResultPage,
  ImportResultPage,
  LedgerPage,
  MarksheetPage,
  RankPage,
  ResultPublishPage,
} from "./pages";
import ContextProvider from "./context";
import { AuthWrapper } from "components";
import { BusinessPermissionEnum, RoleTypeEnum } from "interfaces";

function Index() {
  return (
    <Route path="/result" Component={ContextProvider}>
      <Route
        path={"rank"}
        element={
          <AuthWrapper
            business_permission={
              BusinessPermissionEnum.MARKSHEET_GRADE_WISE_MARKS //TODO: update permission
            }
          >
            <RankPage />
          </AuthWrapper>
        }
      />
      <Route
        path={"create"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.RESULT_GRADE_WISE_MARKS}
          >
            <EditResultPage />
          </AuthWrapper>
        }
      />
      <Route
        path={"marksheet"}
        element={
          <AuthWrapper
            alsoFor={RoleTypeEnum.STUDENT}
            business_permission={
              BusinessPermissionEnum.MARKSHEET_GRADE_WISE_MARKS
            }
          >
            <MarksheetPage />
          </AuthWrapper>
        }
      />
      <Route
        path={"ledger"}
        element={
          <AuthWrapper
            business_permission={
              BusinessPermissionEnum.MARKSHEET_GRADE_WISE_MARKS
            }
          >
            <LedgerPage />
          </AuthWrapper>
        }
      />
      <Route path={"publish"} element={<ResultPublishPage />} />
      <Route path={"import"} element={<ImportResultPage />} />
    </Route>
  );
}

export default Index;
