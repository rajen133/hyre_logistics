import React from "react";
import { Route } from "react-router-dom";
import { ParamsStringEnum } from "interfaces";

import { EditBookPage, BookPage } from "./pages";
import { DataContextProvider } from "./context";
function Index() {
  return (
    <Route path="/library/book" Component={DataContextProvider}>
      <Route path={"create"} element={<EditBookPage />} />
      <Route path={`edit/:${ParamsStringEnum.ID}`} element={<EditBookPage />} />
      <Route path={""} element={<BookPage />} />
    </Route>
  );
}

export default Index;
