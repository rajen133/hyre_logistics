import React, { useContext } from "react";
import { createContext, useState } from "react";

import { Api } from "services";

import { OptionContextInterface } from "./interfaces";
import ApiUrl from "utils/apiUrl";
import { AppContext } from "../appContext";

export const OptionContext = createContext<OptionContextInterface>({
  options: {
    yearType: [],
    sections: [],
    grades: [],
  },
  handlers: {
    getYearTypeOptionsHandler() {},
    getSectionOptionsHandler() {},
    getGradeOptionsHandler() {},
  },
});

const OptionProvider = ({ children }) => {
  const [yearType, setYearType] = useState([]);
  const [sections, setSections] = useState([]);
  const [grades, setGrades] = useState([]);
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
    getSectionOptionsHandler: async () => {
      try {
        const res = await getApi(ApiUrl.section.get_sections);
        setSections(res?.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
      }
    },
    getGradeOptionsHandler: async () => {
      try {
        const res = await getApi(ApiUrl.grade.get_grades);
        setGrades(res?.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
      }
    },
  };

  const contextValue = {
    options: {
      yearType,
      sections,
      grades,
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
