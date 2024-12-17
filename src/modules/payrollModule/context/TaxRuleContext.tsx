import React, { createContext, useContext, useState } from "react";

import { Api } from "services";

import { apiUrl } from "utils";
import { AppContext } from "context";
import { ModuleDataContextInterface, TaxRuleInterface } from "interfaces";

export const TaxRuleContext = createContext<
  ModuleDataContextInterface<TaxRuleInterface>
>({
  isLoading: false,
  lists: [],
  handlers: {
    getListsHandler(query) {},
  },
});

const DataContextProvider = ({ children }) => {
  const { getApi } = Api();
  const {
    handlers: { setErrorState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [lists, setLists] = useState([]);

  const dataHandlers = {
    getListsHandler: async (query?: any) => {
      try {
        setLoading(true);
        let res = await getApi(apiUrl.tax_rule.get_lists, {
          ...query,
        });
        const data = res?.data;
        setLists(data);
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
    <TaxRuleContext.Provider value={contextValues}>
      {children}
    </TaxRuleContext.Provider>
  );
};

export default DataContextProvider;
