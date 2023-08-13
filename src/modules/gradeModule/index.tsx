import React from "react";
import { Route } from "react-router-dom";
import { CreateGradePage, GradePage } from "./pages";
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
      <Route path={"create"} element={<CreateGradePage />} />
    </Route>
  );
}

export default Index;
