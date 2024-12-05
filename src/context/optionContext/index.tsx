import React, { createContext, useContext, useEffect, useState } from "react";

import {
  ExamTypesInterface,
  HouseInterface,
  InformationInterface,
  PermissionEnum,
  RoleTypeEnum,
  StudentInterface,
  YearInterface,
} from "interfaces";
import { Api } from "services";
import { apiUrl } from "utils";
import { AppContext } from "context";
import { useAuthorizationHook } from "hooks";

import { OptionContextInterface } from "./interfaces";

export const OptionContext = createContext<OptionContextInterface>({
  optionObjects: {
    inventoryProductOptionsObject: {},
    inventoryVendorOptionsObject: {},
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
    usersOptionsObject: {},
    feeCategoryOptionsObject: {},
    usersDetailsObject: {},
    salaryTopicOptionsObject: {},
    studentOptionsObject: {},
  },
  options: {
    inventoryProductOptions: [],
    inventoryVendorOptions: [],
    feeCategoryOptions: [],
    smsPackageOptions: [],
    usersOptions: [],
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
    salaryTopicOptions: [],
  },
  handlers: {
    getInventoryProductOptionHandler() {},
    getInventoryVendorOptionHandler() {},
    getFeeCategoryOptionsHandler() {},
    getSMSPackageOptionsHandler() {},
    getUserOptionHandler() {},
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
    getUserDetailsHandler(id) {},
    getSalaryTopicHandler() {},
    getStudentDetailsHandler(props) {},
  },
});

const OptionProvider = ({ children }) => {
  const {
    state: { isAuthenticated, profileDetails },
  } = useContext(AppContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const [yearType, setYearType] = useState([]);
  const [smsPackageOptions, setSMSPackageOptions] = useState([]);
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
  const [salaryTopicOptions, setSalaryTopicOptions] = useState([]);
  const [userLevels, setUserLevels] = useState([]);
  const [usersOptions, setUsersOptions] = useState([]);
  const [streamOptions, setStreamOptions] = useState([]);
  const [gradeLevelOptions, setGradeLevelOptions] = useState([]);
  const [feeCategoryOptions, setFeeCategoryOptions] = useState([]);
  const [feeCategoryOptionsObject, setFeeCategoryOptionsObject] = useState({});
  const [gradeLevelOptionsObject, setGradeLevelOptionsObject] = useState({});
  const [usersOptionsObject, setUsersOptionsObject] = useState({});
  const [streamOptionsObject, setStreamOptionsObject] = useState({});
  const [userLevelOptionsObject, setUserLevelOptionsObject] = useState({});
  const [bookOptionsObject, setBookOptionsObject] = useState({});
  const [roomOptionsObject, setRoomOptionsObject] = useState({});
  const [rackOptionsObject, setRackOptionsObject] = useState({});
  const [gradeOptionsObject, setGradeOptionsObject] = useState({});
  const [houseOptionsObject, setHouseOptionsObject] = useState({});
  const [studentOptionsObject, setStudentOptionsObject] = useState({});
  const [sectionOptionsObject, setSectionOptionsObject] = useState({});
  const [informationOptionsObject, setInformationOptionsObject] = useState({});
  const [yearOptionsObject, setYearOptionsObject] = useState({});
  const [bankOptionsObject, setBankOptionsObject] = useState({});
  const [subjectOptionsObject, setSubjectOptionsObject] = useState({});
  const [examTypeOptionsObject, setExamTypeOptionsObject] = useState({});
  const [examOptionsObject, setExamOptionsObject] = useState({});
  const [staffOptionsObject, setStaffOptionsObject] = useState({});
  const [usersDetailsObject, setUsersDetailsObject] = useState({});
  const [salaryTopicOptionsObject, setSalaryTopicOptionsObject] = useState({});
  const [questionCategoryOptionsObject, setQuestionCategoryOptionsObject] =
    useState({});
  const [inventoryProductOptionsObject, setInventoryProductOptionsObject] =
    useState({});
  const [inventoryVendorOptionsObject, setInventoryVendorOptionsObject] =
    useState({});

  const [inventoryProductOptions, setInventoryProductOptions] = useState([]);
  const [inventoryVendorOptions, setInventoryVendorOptions] = useState([]);

  useEffect(() => {
    (async () => {
      if (!isAuthenticated) return;
      const haveRoomAccess = checkHaveAccess(
        PermissionEnum.VIEW_ROOM,
        null,
        "api_level_permission",
      );
      const haveFeeCategoryAccess = checkHaveAccess(
        PermissionEnum.VIEW_FEE_CATEGORY,
        null,
        "api_level_permission",
      );
      const haveRackAccess = checkHaveAccess(
        PermissionEnum.VIEW_RACK,
        null,
        "api_level_permission",
      );
      const haveSectionAccess = checkHaveAccess(
        PermissionEnum.VIEW_SECTION,
        null,
        "api_level_permission",
      );
      const haveGradeAccess = checkHaveAccess(
        PermissionEnum.VIEW_GRADE,
        null,
        "api_level_permission",
      );
      const haveHouseAccess = checkHaveAccess(
        PermissionEnum.VIEW_HOUSE,
        null,
        "api_level_permission",
      );
      const haveYearAccess = checkHaveAccess(
        PermissionEnum.VIEW_YEAR,
        null,
        "api_level_permission",
      );
      const haveBankAccess = checkHaveAccess(
        PermissionEnum.VIEW_BANK,
        null,
        "api_level_permission",
      );
      const haveSubjectAccess = checkHaveAccess(
        PermissionEnum.VIEW_SUBJECT,
        null,
        "api_level_permission",
      );
      const haveExamTypeAccess = checkHaveAccess(
        PermissionEnum.VIEW_EXAM_TYPE,
        null,
        "api_level_permission",
      );
      const haveExamAccess = checkHaveAccess(
        PermissionEnum.VIEW_EXAM,
        null,
        "api_level_permission",
      );
      const haveQuestionCategoryAccess = checkHaveAccess(
        PermissionEnum.VIEW_QUESTION_CATAGORY,
        null,
        "api_level_permission",
      );
      const haveStaffAccess = checkHaveAccess(
        PermissionEnum.VIEW_STAFF,
        null,
        "api_level_permission",
      );
      const haveBookAccess = checkHaveAccess(
        PermissionEnum.VIEW_BOOK,
        null,
        "api_level_permission",
      );
      const isOnlyAdmin = checkHaveAccess(null, RoleTypeEnum.ADMIN);
      const haveStreamAccess = checkHaveAccess(
        PermissionEnum.VIEW_STREAM,
        null,
        "api_level_permission",
      );
      const haveLevelAccess = checkHaveAccess(
        PermissionEnum.VIEW_LEVEL,
        null,
        "api_level_permission",
      );
      const haveSalaryTopicAccess = checkHaveAccess(
        PermissionEnum.VIEW_SALARY_TOPIC,
        null,
        "api_level_permission",
      );
      const haveInventoryProductAccess = checkHaveAccess(
        PermissionEnum.VIEW_PRODUCT,
        null,
        "api_level_permission",
      );
      const haveInventoryVendorAccess = checkHaveAccess(
        PermissionEnum.VIEW_VENDOR,
        null,
        "api_level_permission",
      );
      await Promise.all([
        haveInventoryProductAccess &&
          handlers.getInventoryProductOptionHandler(),
        haveInventoryVendorAccess && handlers.getInventoryVendorOptionHandler(),
        haveRoomAccess && handlers.getRoomOptionsHandler(),
        haveFeeCategoryAccess && handlers.getFeeCategoryOptionsHandler(),
        haveRackAccess && handlers.getRackOptionsHandler(),
        handlers.getInformationHandler(),
        haveSectionAccess && handlers.getSectionOptionsHandler(),
        haveGradeAccess && handlers.getGradeOptionsHandler(),
        haveHouseAccess && handlers.getHouseOptionsHandler(),
        haveYearAccess && handlers.getYearOptionsHandler(),
        haveBankAccess && handlers.getBankOptionsHandler(),
        haveSubjectAccess && handlers.getSubjectOptionsHandler(),
        haveExamTypeAccess && handlers.getExamTypeOptionsHandler(),
        haveExamAccess && handlers.getExamOptionsHandler(),
        haveQuestionCategoryAccess &&
          handlers.getQuestionCategoryOptionsHandler(),
        haveStaffAccess && handlers.getStaffOptionsHandler(),
        haveBookAccess && handlers.getBookOptionsHandler(),
        isOnlyAdmin && handlers.getUserLevelOptionHandler(),
        haveStreamAccess && handlers.getStreamOptionsHandler(),
        haveLevelAccess && handlers.getGradeLevelOptionsHandler(),
        haveSalaryTopicAccess && handlers.getSalaryTopicHandler(),
        handlers?.getUserOptionHandler(),
      ]);
    })();
  }, [isAuthenticated]);

  const { getApi, postApi } = Api();

  const handlers = {
    getYearTypeOptionsHandler: async () => {
      try {
        const res = await getApi(apiUrl.yearType.get_yearType);
        setYearType(res?.data);
      } catch (err) {}
    },
    getSMSPackageOptionsHandler: async () => {
      try {
        const res = await getApi(apiUrl.auth.get_sms_package);
        setSMSPackageOptions(res?.data);
      } catch (err) {}
    },
    getUserOptionHandler: async () => {
      try {
        const res = await getApi(apiUrl.auth.get_users, {
          tenant_id: profileDetails?.tenant_id,
        });
        const data = res?.data;
        setUsersOptions(data);
        let object = {};
        data?.map((e) => {
          if (!object[e?.id]) {
            object[e?.id] = e;
          }
        });
        setUsersOptionsObject(object);
      } catch (err) {}
    },
    getStudentDetailsHandler: async (props: {
      students?: StudentInterface[];
      id?: string;
    }) => {
      try {
        let object = { ...studentOptionsObject };
        if (props?.students?.length > 0) {
          props?.students?.map((e) => {
            object[e?.id] = e;
          });
        }
        if (props?.id && !studentOptionsObject[props?.id]) {
          const res = await getApi(
            apiUrl.student.get_studentDetails(props?.id),
            {
              attribute:
                "first_name,middle_name,last_name,name_in_nepali,gender,id,image,username",
            },
          );
          object[props.id] = res?.data;
        }
        setStudentOptionsObject((e) => {
          return {
            ...e,
            ...object,
          };
        });
      } catch (err) {}
    },
    async getInventoryProductOptionHandler() {
      try {
        const res = await getApi(apiUrl.inventoryProducts.get_lists, {});
        const data = res?.data;
        setInventoryProductOptions(data);
        let object = {};
        data?.map((e) => {
          if (!object[e?.id]) {
            object[e?.id] = e;
          }
        });
        setInventoryProductOptionsObject(object);
      } catch (err) {}
    },
    async getInventoryVendorOptionHandler() {
      try {
        const res = await getApi(apiUrl.inventoryVendor.get_lists, {});
        const data = res?.data;
        setInventoryVendorOptions(data);
        let object = {};
        data?.map((e) => {
          if (!object[e?.id]) {
            object[e?.id] = e;
          }
        });
        setInventoryVendorOptionsObject(object);
      } catch (err) {}
    },

    getSalaryTopicHandler: async () => {
      try {
        const res = await getApi(apiUrl.salary_topics.get_lists, {});
        const data = res?.data;
        setSalaryTopicOptions(data);
        let object = {};
        data?.map((e) => {
          if (!object[e?.id]) {
            object[e?.id] = e;
          }
        });
        setSalaryTopicOptionsObject(object);
      } catch (err) {}
    },
    getUserDetailsHandler: async (id: string) => {
      try {
        if (usersDetailsObject[id]) return;
        const res = await postApi(apiUrl.auth.post_userDetails(id), {});
        const data = res?.data;
        let object = {
          ...usersDetailsObject,
        };
        object[id] = data;
        setUsersDetailsObject(object);
      } catch (err) {}
    },
    getFeeCategoryOptionsHandler: async () => {
      try {
        const res = await getApi(apiUrl.fee_category.get_lists);
        const data = res?.data;
        setFeeCategoryOptions(data);
        let object = {};
        data?.map((e) => {
          if (!object[e?.id]) {
            object[e?.id] = e;
          }
        });
        setFeeCategoryOptionsObject(object);
      } catch (err) {}
    },
    getStreamOptionsHandler: async () => {
      try {
        const res = await getApi(apiUrl.stream.get_lists);
        const data = res?.data;
        setStreamOptions(data);
        let object = {};
        data?.map((e) => {
          if (!object[e?.id]) {
            object[e?.id] = e;
          }
        });
        setStreamOptionsObject(object);
      } catch (err) {}
    },
    getGradeLevelOptionsHandler: async () => {
      try {
        const res = await getApi(apiUrl.level.get_lists);
        const data = res?.data;
        setGradeLevelOptions(data);
        let object = {};
        data?.map((e) => {
          if (!object[e?.id]) {
            object[e?.id] = e;
          }
        });
        setGradeLevelOptionsObject(object);
      } catch (err) {}
    },
    getUserLevelOptionHandler: async () => {
      try {
        const res = await getApi(apiUrl.userLevel.get_lists);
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
      } catch (err) {}
    },
    getBookOptionsHandler: async () => {
      try {
        const res = await getApi(apiUrl.book.get_lists);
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
      } catch (err) {}
    },
    getStaffOptionsHandler: async () => {
      try {
        const res = await getApi(apiUrl.staff.get_staffs);
        setStaffOptions(res?.data);
        let object = {};
        res?.data?.map((e) => {
          if (!object[e?.id]) {
            object[e?.id] = e;
          }
        });
        setStaffOptionsObject(object);
      } catch (err) {}
    },
    getExamOptionsHandler: async () => {
      try {
        const res = await getApi(apiUrl.exam.get_exam);
        setExamOptions(res?.data);
        let object = {};
        res?.data?.map((e) => {
          if (!object[e?.id]) {
            object[e?.id] = e;
          }
        });
        setExamOptionsObject(object);
      } catch (err) {}
    },
    getRoomOptionsHandler: async () => {
      try {
        const res = await getApi(apiUrl.room.get_lists);
        setRoomOptions(res?.data);
        let object = {};
        res?.data?.map((e) => {
          if (!object[e?.id]) {
            object[e?.id] = e;
          }
        });
        setRoomOptionsObject(object);
      } catch (err) {}
    },
    getRackOptionsHandler: async () => {
      try {
        const res = await getApi(apiUrl.rack.get_lists);
        setRackOptions(res?.data);
        let object = {};
        res?.data?.map((e) => {
          if (!object[e?.id]) {
            object[e?.id] = e;
          }
        });
        setRackOptionsObject(object);
      } catch (err) {}
    },
    getQuestionCategoryOptionsHandler: async () => {
      try {
        const res = await getApi(apiUrl.questionCategory.get_lists);
        setQuestionCategoryOptions(res?.data);
        let object = {};
        res?.data?.map((e) => {
          if (!object[e?.id]) {
            object[e?.id] = e;
          }
        });
        setQuestionCategoryOptionsObject(object);
      } catch (err) {}
    },
    getHouseOptionsHandler: async () => {
      try {
        const res = await getApi(apiUrl.house.get_houses);
        const data: HouseInterface[] = res?.data;
        setHouseOptions(data);
        let houseObject = {};
        data?.map((e) => {
          if (!houseObject[e?.id]) {
            houseObject[e?.id] = e;
          }
        });
        setHouseOptionsObject(houseObject);
      } catch (err) {}
    },
    getInformationHandler: async () => {
      try {
        const res = await getApi(apiUrl.information.get_information);
        const data: InformationInterface[] = res?.data;
        setInformationOptions(data);
        let informationObject = {};
        data?.map((e) => {
          if (!informationObject[e?.id]) {
            informationObject[e?.id] = e;
          }
        });
        setInformationOptionsObject(informationObject);
      } catch (err) {}
    },
    getExamTypeOptionsHandler: async () => {
      try {
        const res = await getApi(apiUrl.examType.get_examTypes);
        const data: ExamTypesInterface[] = res?.data;
        setExamTypeOptions(data);
        let Object = {};
        data?.map((e) => {
          if (!Object[e?.id]) {
            Object[e?.id] = e;
          }
        });
        setExamTypeOptionsObject(Object);
      } catch (err) {}
    },
    getYearOptionsHandler: async () => {
      try {
        const res = await getApi(apiUrl.year.get_years);
        const data: YearInterface[] = res?.data;
        setYearOptions(data);
        let yearObject = {};
        data?.map((e) => {
          if (!yearObject[e?.id]) {
            yearObject[e?.id] = e;
          }
        });
        setYearOptionsObject(yearObject);
      } catch (err) {}
    },
    getGradeOptionsHandler: async () => {
      try {
        const res = await getApi(apiUrl.grade.get_grades);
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
      } catch (err) {}
    },
    getSubjectOptionsHandler: async () => {
      try {
        const res = await getApi(apiUrl.subject.get_subjects);
        setSubjectOptions(res?.data);
        let subjectOptionObject = {};
        res?.data?.map((e) => {
          if (!subjectOptionObject[e?.id]) {
            subjectOptionObject[e?.id] = e;
          }
        });
        setSubjectOptionsObject(subjectOptionObject);
      } catch (err) {}
    },
    getBankOptionsHandler: async () => {
      try {
        const res = await getApi(apiUrl.bank.get_banks);
        setBankOptions(res?.data);
        let bankOptionObject = {};
        res?.data?.map((e) => {
          if (!bankOptionObject[e?.id]) {
            bankOptionObject[e?.id] = e;
          }
        });
        setBankOptionsObject(bankOptionObject);
      } catch (err) {}
    },
    getSectionOptionsHandler: async () => {
      try {
        const res = await getApi(apiUrl.section.get_sections);
        const data = res?.data;
        setSectionOptions(data);
        let sectionOptionsObject = {};
        data?.map((e) => {
          if (!sectionOptionsObject[e?.id]) {
            sectionOptionsObject[e?.id] = e;
          }
        });
        setSectionOptionsObject(sectionOptionsObject);
      } catch (err) {}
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
      usersOptionsObject,
      feeCategoryOptionsObject,
      usersDetailsObject,
      salaryTopicOptionsObject,
      inventoryVendorOptionsObject,
      inventoryProductOptionsObject,
      studentOptionsObject,
    },
    options: {
      feeCategoryOptions,
      usersOptions,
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
      smsPackageOptions,
      salaryTopicOptions,
      inventoryVendorOptions,
      inventoryProductOptions,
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
