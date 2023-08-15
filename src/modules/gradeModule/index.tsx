import React from "react";
import { Route } from "react-router-dom";
import { EditGradePage, GradePage, AssignSubjectPage } from "./pages";
import { GradeContextProvider } from "./context";
import { AssignSectionModal } from "./modal";
import { ParamsStringEnum } from "../../interfaces";
function Index() {
  return (
    <Route path="/setting/grades" Component={GradeContextProvider}>
      <Route path={""} element={<GradePage />}>
        <Route
          path={`assign-section/:${ParamsStringEnum.ID}`}
          element={<AssignSectionModal />}
        />
      </Route>
      <Route path={"create"} element={<EditGradePage />} />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={<EditGradePage />}
      />
      <Route path={"assign-subjects"} element={<AssignSubjectPage />} />
    </Route>
  );
}

export default Index;
