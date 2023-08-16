import React from "react";
import { Route } from "react-router-dom";
import { ParamsStringEnum } from "interfaces";
import { BankPage, EditBankPage } from "./pages";
import { BankContextProvider } from "./context";
function Index() {
  return (
    <Route path="/setting/banks" Component={BankContextProvider}>
      <Route path={""} element={<BankPage />} />
      <Route path={"create"} element={<EditBankPage />} />
      <Route path={`edit/:${ParamsStringEnum.ID}`} element={<EditBankPage />} />
    </Route>
  );
}

export default Index;
