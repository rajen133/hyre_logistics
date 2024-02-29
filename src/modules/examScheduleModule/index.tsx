import React from "react";
import { Route } from "react-router-dom";

import { ExamSchedulePage } from "./pages";
import { DataContextProvider } from "./context";
import { BusinessPermissionEnum } from "../../interfaces";
import { AuthWrapper } from "../../components";

function Index() {
  return (
    <Route path="/examinations/schedule" Component={DataContextProvider}>
      <Route
        path={""}
        element={
          <AuthWrapper
            business_permission={
              BusinessPermissionEnum.GRADE_WISE_EXAM_EXAM_SCHEDULE
            }
          >
            <ExamSchedulePage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
