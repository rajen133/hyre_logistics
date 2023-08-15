import React from "react";
import { Route } from "react-router-dom";
import { BankPage, CreateBankPage } from "./pages";
import { BankContextProvider } from "./context";
function Index() {
  return (
    <Route path="/setting/banks" Component={BankContextProvider}>
      <Route path={""} element={<BankPage />} />
      <Route path={"create"} element={<CreateBankPage />} />
    </Route>
  );
}

export default Index;
