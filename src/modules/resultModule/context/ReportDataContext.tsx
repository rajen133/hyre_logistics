import React, { createContext, useContext, useState } from "react";

import { Api } from "services";
import { apiUrl } from "utils";
import { AppContext } from "context";
import { ReportCardInterface } from "../interfaces";
interface ContextInterface {
  report: Partial<ReportCardInterface>;
  handlers: {
    generateReportCardHandler(
      query: any,
    ): Promise<Partial<ReportCardInterface>>;
  };
}

export const ReportDataContext = createContext<ContextInterface>({
  report: {},
  handlers: {
    generateReportCardHandler: async (query?: any) => {
      return {};
    },
  },
});

const DataContextProvider = ({ children }) => {
  const [report, setReport] = useState({});
  const { postApi } = Api();
  const {
    handlers: { setErrorState },
  } = useContext(AppContext);

  const dataHandlers = {
    generateReportCardHandler: async (query: any) => {
      try {
        const res = await postApi(apiUrl.result.post_reportCard, query);
        setReport(res?.data);
        return res?.data;
      } catch (err) {
        setErrorState(true, err?.message);
        return [];
      }
    },
  };

  const contextValues = {
    report,
    handlers: dataHandlers,
  };

  return (
    <ReportDataContext.Provider value={contextValues}>
      {children}
    </ReportDataContext.Provider>
  );
};

export default DataContextProvider;
