import React from "react";
import { Route } from "react-router-dom";
import { EditStaffPage } from "./pages";
import { StudentContextProvider } from "./context";

function Index() {
  return (
    <Route path="/staff" Component={StudentContextProvider}>
      <Route path={"create"} element={<EditStaffPage />} />
    </Route>
  );
}

export default Index;
