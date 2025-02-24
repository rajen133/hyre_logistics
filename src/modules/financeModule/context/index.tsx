import React from "react";
import { Outlet } from "react-router-dom";

import ExpensesContextProvider, { ExpensesContext } from "./ExpensesContext";

function ContextProvider() {
  return (
    <ExpensesContextProvider>
      <Outlet />
    </ExpensesContextProvider>
  );
}
export default ContextProvider;

export { ExpensesContext };
