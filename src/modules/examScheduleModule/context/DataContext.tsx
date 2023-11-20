import React, { createContext, useContext, useState } from "react";

import { Outlet } from "react-router-dom";
import { Api } from "services";

import ApiUrl from "utils/apiUrl";
import { AppContext } from "context";
import { GradeExamInterface } from "interfaces";

interface ContextInterface {
  isLoading: boolean;
  lists: GradeExamInterface[];
  handlers: {
    getListsHandler(query: any);
  };
}

export const DataContext = createContext<ContextInterface>({
  isLoading: false,
  lists: [],
  handlers: {
    getListsHandler(query) {},
  },
});

const DataContextProvider = () => {
  const { getApi } = Api();
  const {
    handlers: { setErrorState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [lists, setLists] = useState([]);

  const dataHandlers = {
    getListsHandler: async (query) => {
      try {
        setLoading(true);
        let res = await getApi(ApiUrl.gradeExam.get_gradeExam, query);
        setLists(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },
  };

  const contextValues = {
    isLoading,
    lists,
    handlers: dataHandlers,
  };

  return (
    <DataContext.Provider value={contextValues}>
      <Outlet />
    </DataContext.Provider>
  );
};

export default DataContextProvider;
