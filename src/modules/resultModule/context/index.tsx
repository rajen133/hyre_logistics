import React from "react";
import { Outlet } from "react-router-dom";

import ResultDataContextProvider, {
  ResultDataContext,
} from "./ResultDataContext";
import ReportDataContextProvider, {
  ReportDataContext,
} from "./ReportDataContext";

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
