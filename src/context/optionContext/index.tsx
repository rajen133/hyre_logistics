import React, { useContext, createContext, useState, useEffect } from "react";

import { Api } from "services";
import ApiUrl from "utils/apiUrl";

import { AppContext } from "../appContext";
import { OptionContextInterface } from "./interfaces";
import { HouseInterface } from "../../interfaces";

export const OptionContext = createContext<OptionContextInterface>({
  optionObjects: {
    gradeOptionsObject: {},
    houseOptionsObject: {},
    sectionOptionsObject: {},
  },
  options: {
    yearType: [],
    gradeOptions: [],
    yearOptions: [],
    subjectOptions: [],
    sectionOptions: [],
    houseOptions: [],
    informationOptions: [],
  },
  handlers: {
    getYearTypeOptionsHandler() {},
    getSubjectOptionsHandler() {},
    getYearOptionsHandler() {},
    getSectionOptionsHandler() {},
    getGradeOptionsHandler() {},
    getInformationHandler() {},
    getHouseOptionsHandler() {},
  },
});

const OptionProvider = ({ children }) => {
  const [yearType, setYearType] = useState([]);
  const [gradeOptions, setGradeOptions] = useState([]);
  const [subjectOptions, setSubjectOptions] = useState([]);
  const [yearOptions, setYearOptions] = useState([]);
  const [sectionOptions, setSectionOptions] = useState([]);
  const [houseOptions, setHouseOptions] = useState([]);
  const [informationOptions, setInformationOptions] = useState([]);
  const [gradeOptionsObject, setGradeOptionsObject] = useState({});
  const [houseOptionsObject, setHouseOptionsObject] = useState({});
  const [sectionOptionsObject, setSectionOptionsObject] = useState({});
  const {
    handlers: { setErrorState },
  } = useContext(AppContext);

  const { getApi } = Api();
  useEffect(() => {
    handlers?.getInformationHandler();
  }, []);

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
    getHouseOptionsHandler: async () => {
      try {
        const res = await getApi(ApiUrl.house.get_houses);
        const data: HouseInterface[] = res?.data;
        setHouseOptions(data);
        let houseObject = {};
        data?.map((e) => {
          if (!houseObject[e?.id]) {
            houseObject[e?.id] = e;
          }
        });
        setHouseOptionsObject(houseObject);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
      }
    },
    getInformationHandler: async () => {
      try {
        const res = await getApi(ApiUrl.information.get_information);
        setInformationOptions(res?.data);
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
        const data = res?.data;
        setGradeOptions(data);
        let gradeOptionsObject = {};
        data?.map((e) => {
          if (!gradeOptionsObject[e?.id]) {
            gradeOptionsObject[e?.id] = e;
          }
        });
        setGradeOptionsObject(gradeOptionsObject);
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
        const data = res?.data;
        setSectionOptions(data);
        let sectionOptionsObject = {};
        data?.map((e) => {
          if (!sectionOptionsObject[e?.id]) {
            sectionOptionsObject[e?.id] = e;
          }
        });
        setSectionOptionsObject(sectionOptionsObject);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
      }
    },
  };

  const contextValue = {
    optionObjects: {
      houseOptionsObject,
      gradeOptionsObject,
      sectionOptionsObject,
    },
    options: {
      yearType,
      subjectOptions,
      gradeOptions,
      yearOptions,
      sectionOptions,
      houseOptions,
      informationOptions,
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
