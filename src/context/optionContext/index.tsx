import React, { createContext, useContext, useEffect, useState } from "react";

import { Api } from "services";
import ApiUrl from "utils/apiUrl";

import {
  ExamTypesInterface,
  HouseInterface,
  InformationInterface,
  BusinessPermissionEnum,
  YearEnumStatus,
  YearInterface,
  PermissionEnum,
} from "interfaces";
import { useAuthorizationHook } from "hooks";

import { AppContext } from "../appContext";
import { OptionContextInterface } from "./interfaces";

export const OptionContext = createContext<OptionContextInterface>({
  optionObjects: {
    gradeLevelOptionsObject: {},
    staffOptionsObject: {},
    streamOptionsObject: {},
    userLevelOptionsObject: {},
    gradeOptionsObject: {},
    houseOptionsObject: {},
    sectionOptionsObject: {},
    informationOptionsObject: {},
    yearOptionsObject: {},
    bankOptionsObject: {},
    subjectOptionsObject: {},
    examTypeOptionsObject: {},
    examOptionsObject: {},
    questionCategoryOptionsObject: {},
    roomOptionsObject: {},
    rackOptionsObject: {},
    bookOptionsObject: {},
  },
  options: {
    streamOptions: [],
    gradeLevelOptions: [],
    userLevels: [],
    yearType: [],
    staffOptions: [],
    gradeOptions: [],
    yearOptions: [],
    subjectOptions: [],
    sectionOptions: [],
    houseOptions: [],
    informationOptions: [],
    bankOptions: [],
    examTypeOptions: [],
    examOptions: [],
    questionCategoryOptions: [],
    rackOptions: [],
    roomOptions: [],
    bookOptions: [],
  },
  handlers: {
    getStreamOptionsHandler() {},
    getGradeLevelOptionsHandler() {},
    getUserLevelOptionHandler() {},
    getBookOptionsHandler() {},
    getRoomOptionsHandler() {},
    getRackOptionsHandler() {},
    getYearTypeOptionsHandler() {},
    getStaffOptionsHandler() {},
    getSubjectOptionsHandler() {},
    getYearOptionsHandler() {},
    getSectionOptionsHandler() {},
    getGradeOptionsHandler() {},
    getInformationHandler() {},
    getHouseOptionsHandler() {},
    getBankOptionsHandler() {},
    getExamTypeOptionsHandler() {},
    getExamOptionsHandler() {},
    getQuestionCategoryOptionsHandler() {},
  },
});

const OptionProvider = ({ children }) => {
  const {
    state: { isAuthenticated, profileDetails },
    handlers: { setActiveYearHandler },
  } = useContext(AppContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const [yearType, setYearType] = useState([]);
  const [staffOptions, setStaffOptions] = useState([]);
  const [gradeOptions, setGradeOptions] = useState([]);
  const [subjectOptions, setSubjectOptions] = useState([]);
  const [questionCategoryOptions, setQuestionCategoryOptions] = useState([]);
  const [yearOptions, setYearOptions] = useState([]);
  const [sectionOptions, setSectionOptions] = useState([]);
  const [houseOptions, setHouseOptions] = useState([]);
  const [examTypeOptions, setExamTypeOptions] = useState([]);
  const [examOptions, setExamOptions] = useState([]);
  const [informationOptions, setInformationOptions] = useState([]);
  const [bankOptions, setBankOptions] = useState([]);
  const [roomOptions, setRoomOptions] = useState([]);
  const [rackOptions, setRackOptions] = useState([]);
  const [bookOptions, setBookOptions] = useState([]);
  const [userLevels, setUserLevels] = useState([]);
  const [streamOptions, setStreamOptions] = useState([]);
  const [gradeLevelOptions, setGradeLevelOptions] = useState([]);
  const [gradeLevelOptionsObject, setGradeLevelOptionsObject] = useState({});
  const [streamOptionsObject, setStreamOptionsObject] = useState({});
  const [userLevelOptionsObject, setUserLevelOptionsObject] = useState({});
  const [bookOptionsObject, setBookOptionsObject] = useState({});
  const [roomOptionsObject, setRoomOptionsObject] = useState({});
  const [rackOptionsObject, setRackOptionsObject] = useState({});
  const [gradeOptionsObject, setGradeOptionsObject] = useState({});
  const [houseOptionsObject, setHouseOptionsObject] = useState({});
  const [sectionOptionsObject, setSectionOptionsObject] = useState({});
  const [informationOptionsObject, setInformationOptionsObject] = useState({});
  const [yearOptionsObject, setYearOptionsObject] = useState({});
  const [bankOptionsObject, setBankOptionsObject] = useState({});
  const [subjectOptionsObject, setSubjectOptionsObject] = useState({});
  const [examTypeOptionsObject, setExamTypeOptionsObject] = useState({});
  const [examOptionsObject, setExamOptionsObject] = useState({});
  const [staffOptionsObject, setStaffOptionsObject] = useState({});
  const [questionCategoryOptionsObject, setQuestionCategoryOptionsObject] =
    useState({});
  useEffect(() => {
    (async () => {
      if (!isAuthenticated) return;
      const haveRoomAccess = checkHaveAccess(
        PermissionEnum.VIEW_ROOM,
        false,
        "api_level_permission"
      );
      const haveRackAccess = checkHaveAccess(
        PermissionEnum.VIEW_RACK,
        false,
        "api_level_permission"
      );
      const haveSectionAccess = checkHaveAccess(
        PermissionEnum.VIEW_SECTION,
        false,
        "api_level_permission"
      );
      const haveGradeAccess = checkHaveAccess(
        PermissionEnum.VIEW_GRADE,
        false,
        "api_level_permission"
      );
      const haveHouseAccess = checkHaveAccess(
        PermissionEnum.VIEW_HOUSE,
        false,
        "api_level_permission"
      );
      const haveYearAccess = checkHaveAccess(
        PermissionEnum.VIEW_YEAR,
        false,
        "api_level_permission"
      );
      const haveBankAccess = checkHaveAccess(
        PermissionEnum.VIEW_BANK,
        false,
        "api_level_permission"
      );
      const haveSubjectAccess = checkHaveAccess(
        PermissionEnum.VIEW_SUBJECT,
        false,
        "api_level_permission"
      );
      const haveExamTypeAccess = checkHaveAccess(
        PermissionEnum.VIEW_EXAM_TYPE,
        false,
        "api_level_permission"
      );
      const haveExaminationAccess = checkHaveAccess(
        PermissionEnum.VIEW_EXAMINATION,
        false,
        "api_level_permission"
      );
      const haveQuestionCategoryAccess = checkHaveAccess(
        PermissionEnum.VIEW_QUESTION_CATAGORY,
        false,
        "api_level_permission"
      );
      const haveStaffAccess = checkHaveAccess(
        PermissionEnum.VIEW_STAFF,
        false,
        "api_level_permission"
      );
      const haveBookAccess = checkHaveAccess(
        PermissionEnum.VIEW_BOOK,
        false,
        "api_level_permission"
      );
      const isOnlyAdmin = checkHaveAccess(null, true);
      const haveStreamAccess = checkHaveAccess(
        PermissionEnum.VIEW_STREAM,
        false,
        "api_level_permission"
      );
      const haveLevelAccess = checkHaveAccess(
        PermissionEnum.VIEW_LEVEL,
        false,
        "api_level_permission"
      );
      await Promise.all([
        haveRoomAccess && handlers.getRoomOptionsHandler(),
        haveRackAccess && handlers.getRackOptionsHandler(),
        handlers.getInformationHandler(),
        haveSectionAccess && handlers.getSectionOptionsHandler(),
        haveGradeAccess && handlers.getGradeOptionsHandler(),
        haveHouseAccess && handlers.getHouseOptionsHandler(),
        haveYearAccess && handlers.getYearOptionsHandler(),
        haveBankAccess && handlers.getBankOptionsHandler(),
        haveSubjectAccess && handlers.getSubjectOptionsHandler(),
        haveExamTypeAccess && handlers.getExamTypeOptionsHandler(),
        haveExaminationAccess && handlers.getExamOptionsHandler(),
        haveQuestionCategoryAccess &&
          handlers.getQuestionCategoryOptionsHandler(),
        haveStaffAccess && handlers.getStaffOptionsHandler(),
        haveBookAccess && handlers.getBookOptionsHandler(),
        isOnlyAdmin && handlers.getUserLevelOptionHandler(),
        haveStreamAccess && handlers.getStreamOptionsHandler(),
        haveLevelAccess && handlers.getGradeLevelOptionsHandler(),
      ]);
    })();
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated && yearOptions?.length > 0) {
      const activeYear = yearOptions?.find(
        (e) => e?.status === YearEnumStatus.ACTIVE
      );
      if (activeYear) {
        setActiveYearHandler(activeYear?.id);
      }
    }
  }, [isAuthenticated, yearOptions]);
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
    getStreamOptionsHandler: async () => {
      try {
        const res = await getApi(ApiUrl.stream.get_lists);
        const data = res?.data;
        setStreamOptions(data);
        let object = {};
        data?.map((e) => {
          if (!object[e?.id]) {
            object[e?.id] = e;
          }
        });
        setStreamOptionsObject(object);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
      }
    },
    getGradeLevelOptionsHandler: async () => {
      try {
        const res = await getApi(ApiUrl.level.get_lists);
        const data = res?.data;
        setGradeLevelOptions(data);
        let object = {};
        data?.map((e) => {
          if (!object[e?.id]) {
            object[e?.id] = e;
          }
        });
        setGradeLevelOptionsObject(object);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
      }
    },
    getUserLevelOptionHandler: async () => {
      try {
        const res = await getApi(ApiUrl.userLevel.get_lists);
        let data = res?.data;
        data = data?.map((e) => {
          return {
            ...e,
            level_ids:
              typeof e?.level_ids == "string"
                ? JSON.parse(e?.level_ids)
                : e?.level_ids,
          };
        });
        setUserLevels(data);
        let object = {};
        data?.map((e) => {
          if (!object[e?.id]) {
            object[e?.id] = e;
          }
        });
        setUserLevelOptionsObject(object);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
      }
    },
    getBookOptionsHandler: async () => {
      try {
        const res = await getApi(ApiUrl.book.get_lists);
        const data = Array.isArray(res?.data)
          ? res?.data
          : Object.values(res?.data);
        setBookOptions(data);
        let object = {};
        data?.map((e) => {
          if (!object[e?.id]) {
            object[e?.id] = e;
          }
        });
        setBookOptionsObject(object);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
      }
    },
    getStaffOptionsHandler: async () => {
      try {
        const res = await getApi(ApiUrl.staff.get_staffs);
        setStaffOptions(res?.data);
        let object = {};
        res?.data?.map((e) => {
          if (!object[e?.id]) {
            object[e?.id] = e;
          }
        });
        setStaffOptionsObject(object);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
      }
    },
    getExamOptionsHandler: async () => {
      try {
        const res = await getApi(ApiUrl.exam.get_exam);
        setExamOptions(res?.data);
        let object = {};
        res?.data?.map((e) => {
          if (!object[e?.id]) {
            object[e?.id] = e;
          }
        });
        setExamOptionsObject(object);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
      }
    },
    getRoomOptionsHandler: async () => {
      try {
        const res = await getApi(ApiUrl.room.get_lists);
        setRoomOptions(res?.data);
        let object = {};
        res?.data?.map((e) => {
          if (!object[e?.id]) {
            object[e?.id] = e;
          }
        });
        setRoomOptionsObject(object);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
      }
    },
    getRackOptionsHandler: async () => {
      try {
        const res = await getApi(ApiUrl.rack.get_lists);
        setRackOptions(res?.data);
        let object = {};
        res?.data?.map((e) => {
          if (!object[e?.id]) {
            object[e?.id] = e;
          }
        });
        setRackOptionsObject(object);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
      }
    },
    getQuestionCategoryOptionsHandler: async () => {
      try {
        const res = await getApi(ApiUrl.questionCategory.get_lists);
        setQuestionCategoryOptions(res?.data);
        let object = {};
        res?.data?.map((e) => {
          if (!object[e?.id]) {
            object[e?.id] = e;
          }
        });
        setQuestionCategoryOptionsObject(object);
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
        const data: InformationInterface[] = res?.data;
        setInformationOptions(data);
        let informationObject = {};
        data?.map((e) => {
          if (!informationObject[e?.id]) {
            informationObject[e?.id] = e;
          }
        });
        setInformationOptionsObject(informationObject);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
      }
    },
    getExamTypeOptionsHandler: async () => {
      try {
        const res = await getApi(ApiUrl.examType.get_examTypes);
        const data: ExamTypesInterface[] = res?.data;
        setExamTypeOptions(data);
        let Object = {};
        data?.map((e) => {
          if (!Object[e?.id]) {
            Object[e?.id] = e;
          }
        });
        setExamTypeOptionsObject(Object);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
      }
    },
    getYearOptionsHandler: async () => {
      try {
        const res = await getApi(ApiUrl.year.get_years);
        const data: YearInterface[] = res?.data;
        setYearOptions(data);
        let yearObject = {};
        data?.map((e) => {
          if (!yearObject[e?.id]) {
            yearObject[e?.id] = e;
          }
        });
        setYearOptionsObject(yearObject);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
      }
    },
    getGradeOptionsHandler: async () => {
      try {
        const res = await getApi(ApiUrl.grade.get_grades);
        let data = res?.data;
        let teachingDetails = profileDetails?.teaching_details;
        if (teachingDetails) {
          data = data.filter((e) => {
            return teachingDetails?.some((_e) => _e?.id == e?.id);
          });
        }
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
        let subjectOptionObject = {};
        res?.data?.map((e) => {
          if (!subjectOptionObject[e?.id]) {
            subjectOptionObject[e?.id] = e;
          }
        });
        setSubjectOptionsObject(subjectOptionObject);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
      }
    },
    getBankOptionsHandler: async () => {
      try {
        const res = await getApi(ApiUrl.bank.get_banks);
        setBankOptions(res?.data);
        let bankOptionObject = {};
        res?.data?.map((e) => {
          if (!bankOptionObject[e?.id]) {
            bankOptionObject[e?.id] = e;
          }
        });
        setBankOptionsObject(bankOptionObject);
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
      informationOptionsObject,
      yearOptionsObject,
      bankOptionsObject,
      subjectOptionsObject,
      examTypeOptionsObject,
      examOptionsObject,
      roomOptionsObject,
      rackOptionsObject,
      bookOptionsObject,
      questionCategoryOptionsObject,
      userLevelOptionsObject,
      gradeLevelOptionsObject,
      streamOptionsObject,
      staffOptionsObject,
    },
    options: {
      streamOptions,
      gradeLevelOptions,
      userLevels,
      yearType,
      subjectOptions,
      gradeOptions,
      yearOptions,
      sectionOptions,
      houseOptions,
      informationOptions,
      bankOptions,
      examTypeOptions,
      examOptions,
      questionCategoryOptions,
      staffOptions,
      roomOptions,
      rackOptions,
      bookOptions,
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
