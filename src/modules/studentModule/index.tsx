import React from "react";
import { Route } from "react-router-dom";
import { EditStudentPage, StudentPage } from "./pages";
import { StudentContextProvider } from "./context";

function Index() {
  return (
    <Route path="/students" Component={StudentContextProvider}>
      <Route path={""} element={<StudentPage />} />
      <Route path={"create"} element={<EditStudentPage />} />
    </Route>
  );
}

export default Index;
