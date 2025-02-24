import React from "react";
import { Route } from "react-router-dom";

import { AuthWrapper } from "components";
import { BusinessPermissionEnum, ParamsStringEnum } from "interfaces";

import ContextProvider from "./context";
import { EditExpensesPage, ExpensesPage, ExpensesDetailsPage } from "./pages";

function Index() {
  return (
    <Route path="/finance" Component={ContextProvider}>
      <Route path={"expenses"}>
        <Route
          path={""}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.SALARY_TOPIC_VIEW} // TODO: update permission
            >
              <ExpensesPage />
            </AuthWrapper>
          }
        >
          <Route
            path={`details/:${ParamsStringEnum.ID}`}
            element={
              <AuthWrapper
                business_permission={BusinessPermissionEnum.SALARY_TOPIC_UPDATE} // TODO: update permission
              >
                <ExpensesDetailsPage />
              </AuthWrapper>
            }
          />
        </Route>
        <Route
          path={"create"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.SALARY_TOPIC_CREATE} // TODO: update permission
            >
              <EditExpensesPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.SALARY_TOPIC_UPDATE} // TODO: update permission
            >
              <EditExpensesPage />
            </AuthWrapper>
          }
        />
      </Route>
    </Route>
  );
}

export default Index;
