import React from "react";
import { Route } from "react-router-dom";
import { ParamsStringEnum } from "interfaces";

import {
  EditGradePage,
  GradePage,
  AssignSubjectPage,
  LevelPage,
  EditLevelPage,
  StreamPage,
  EditStreamPage,
} from "./pages";
import ContextProvider from "./context";
import { AssignSectionModal, ReplicateSubjectModal } from "./modal";
function Index() {
  return (
    <Route path="/setup" Component={ContextProvider}>
      <Route path={"grades"}>
        <Route path={""} element={<GradePage />}>
          <Route
            path={`assign-section/:${ParamsStringEnum.ID}`}
            element={<AssignSectionModal />}
          />
          <Route
            path={`replicate-subjects`}
            element={<ReplicateSubjectModal />}
          />
        </Route>
        <Route path={"create"} element={<EditGradePage />} />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={<EditGradePage />}
        />
        <Route path={"assign-subjects"} element={<AssignSubjectPage />} />
      </Route>{" "}
      <Route path={"levels"}>
        <Route path={""} element={<LevelPage />} />
        <Route path={"create"} element={<EditLevelPage />} />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={<EditLevelPage />}
        />
      </Route>
      <Route path={"streams"}>
        <Route path={""} element={<StreamPage />} />
        <Route path={"create"} element={<EditStreamPage />} />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={<EditStreamPage />}
        />
      </Route>
    </Route>
  );
}

export default Index;
