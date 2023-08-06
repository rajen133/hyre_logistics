import React from "react";
import { Route } from "react-router-dom";
import { CreateSectionPage, SectionPage } from "./pages";
import { SectionContextProvider } from "./context";
function Index() {
  return (
    <Route path="/setting/sections" Component={SectionContextProvider}>
      <Route path={""} index element={<SectionPage />} />
      <Route path={"create"} element={<CreateSectionPage />} />
    </Route>
  );
}

export default Index;
