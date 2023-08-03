import React from "react";
import { Route } from "react-router-dom";
import { CreateSectionPage } from "./pages";
import { SectionContextProvider } from "./context";
function Index() {
  return (
    <Route path="/setting/sections" Component={SectionContextProvider}>
      <Route path={"create"} index element={<CreateSectionPage />} />
    </Route>
  );
}

export default Index;
