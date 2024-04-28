import React, { lazy } from "react";
import { Outlet } from "react-router-dom";

const ResultDataContextProvider = lazy(() => import("./ResultDataContext"));
const ReportDataContextProvider = lazy(() => import("./ReportDataContext"));

import { ResultDataContext } from "./ResultDataContext";
import { ReportDataContext } from "./ReportDataContext";

export default function () {
  return (
    <ResultDataContextProvider>
      <ReportDataContextProvider>
        <Outlet />
      </ReportDataContextProvider>
    </ResultDataContextProvider>
  );
}
export { ResultDataContext, ReportDataContext };
