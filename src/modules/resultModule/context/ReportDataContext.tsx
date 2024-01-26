import React, { createContext, useContext, useState } from "react";

import { Api } from "services";
import { apiUrl } from "utils";
import { AppContext } from "context";

interface ContextInterface {
  report: any;
  handlers: { generateReportCardHandler(query: any) };
}

export const ReportDataContext = createContext<ContextInterface>({
  report: {},
  handlers: {
    generateReportCardHandler(query?: any) {},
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
        setReport(res?.data.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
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
