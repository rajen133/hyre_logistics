import React, { useContext } from "react";
import { createContext, useState } from "react";

import { Api } from "services";

import { OptionContextInterface } from "./interfaces";
import ApiUrl from "utils/apiUrl";
import { AppContext } from "../appContext";

export const OptionContext = createContext<OptionContextInterface>({
  options: {
    yearType: [],
    gradeOptions: [],
    yearOptions: [],
    subjectOptions: [],
    sections: [],
  },
  handlers: {
    getYearTypeOptionsHandler() {},
    getSubjectOptionsHandler() {},
    getYearOptionsHandler() {},
    getSectionOptionsHandler() {},
    getGradeOptionsHandler() {},
  },
});

const OptionProvider = ({ children }) => {
  const [yearType, setYearType] = useState([]);
  const [gradeOptions, setGradeOptions] = useState([]);
  const [subjectOptions, setSubjectOptions] = useState([]);
  const [yearOptions, setYearOptions] = useState([]);
  const [sections, setSections] = useState([]);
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
    getYearOptionsHandler: async () => {
      try {
        const res = await getApi(ApiUrl.year.get_years);
        setYearOptions(res?.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
      }
    },
    getGradeOptionsHandler: async () => {
      try {
        const res = await getApi(ApiUrl.grade.get_grades);
        setGradeOptions(res?.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
      }
    },
    getSubjectOptionsHandler: async () => {
      try {
        const res = await getApi(ApiUrl.subject.get_subjects);
        setSubjectOptions(res?.data);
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
  };

  const contextValue = {
    options: {
      yearType,
      subjectOptions,
      gradeOptions,
      yearOptions,
      sections,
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
