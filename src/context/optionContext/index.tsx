import React, { useContext } from "react";
import { createContext, useState } from "react";

import { Api } from "services";

import { OptionContextInterface } from "./interfaces";
import ApiUrl from "utils/apiUrl";
import { AppContext } from "../appContext";

export const OptionContext = createContext<OptionContextInterface>({
  options: {
    yearType: [],
  },
  handlers: {
    getYearTypeOptionsHandler() {},
  },
});

const OptionProvider = ({ children }) => {
  const [yearType, setYearType] = useState([]);
  const {
    handlers: { setErrorState },
  } = useContext(AppContext);

  const { getApi } = Api();

  const handlers = {
    getYearTypeOptionsHandler: async () => {
      try {
        const res = await getApi(ApiUrl.yearType.get_yearType);
        setYearType(res?.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
      }
    },
  };

  const contextValue = {
    options: {
      yearType,
    },
    handlers,
  };

  return (
    <OptionContext.Provider value={contextValue}>
      {children}
    </OptionContext.Provider>
  );
};

export default OptionProvider;
