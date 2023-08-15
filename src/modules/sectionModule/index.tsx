import React from "react";
import { Route } from "react-router-dom";
import { EditSectionPage, SectionPage } from "./pages";
import { SectionContextProvider } from "./context";
import { AssignGradeModal } from "./modal";
import { ParamsStringEnum } from "../../interfaces";
function Index() {
  return (
    <Route path="/setting/sections" Component={SectionContextProvider}>
      <Route path={""} element={<SectionPage />}>
        <Route
          path={`assign-grade/:${ParamsStringEnum.ID}`}
          element={<AssignGradeModal />}
        />
      </Route>
      <Route path={"create"} element={<EditSectionPage />} />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={<EditSectionPage />}
      />
    </Route>
  );
}

export default Index;
