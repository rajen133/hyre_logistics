import { useContext, useEffect, useState } from "react";
import { apiUrl, DecodeDayValue, getDateRangeHandler } from "utils";
import { Api } from "services";

import { AppContext, OptionContext } from "context";
import {
  DateEventRangeInterface,
  EventInterface,
  EventTypeEnum,
  GradeExamInterface,
  GradeGroupFormFieldInterface,
  GradeSubjectInterface,
  InformationEnum,
  InformationInterface,
  LevelInterface,
  PermissionEnum,
  RackInterface,
  SectionInterface,
  StreamInterface,
  StudentInterface,
  TeachingDetailsInterface,
} from "interfaces";
import { useAuthorizationHook } from "./index";
import ApiUrl from "../utils/apiUrl";
import moment from "moment";
import { AssignOptionalSubjectInterface } from "../modules/studentModule/interfaces";

interface PropsInterface extends Partial<GradeGroupFormFieldInterface> {
  fetchGradeSubject?: boolean;
  fetchGradeExam?: boolean;
  fetchGradeTeachingDetails?: boolean;
  fetchGradeStudent?: boolean;
}
function UseOptionHook(props?: PropsInterface) {
  const grade_id = props?.grade_id;
  const year_id = props?.year_id;
  const stream_id = props?.stream_id;
  const level_id = props?.level_id;
  const sectionId = props?.section_id;
  const shouldHaveLevelID = props?.shouldHaveLevelID;
  const shouldHaveStreamID = props?.shouldHaveStreamID;
  const shouldHaveSectionId = props?.shouldHaveSectionID;
  const fetchGradeSubject = props?.fetchGradeSubject;
  const fetchGradeExam = props?.fetchGradeExam;
  const fetchGradeTeachingDetails = props?.fetchGradeTeachingDetails;

  const { getApi } = Api();
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const [gradeSubjectOptions, setGradeSubjectOptions] = useState<
    GradeSubjectInterface[]
  >([]);
  const [gradeTeachingList, setGradeTeachingList] = useState<
    TeachingDetailsInterface[]
  >([]);
  const [gradeExamOptions, setGradeExamOptions] = useState<
    GradeExamInterface[]
  >([]);
  const [students, setStudents] = useState<StudentInterface[]>([]);
  const {
    options: {
      informationOptions,
      gradeOptions,
      rackOptions,
      districtOptions,
      localLevelOptions,
    },
    optionObjects: {
      gradeLevelOptionsObject,
      streamOptionsObject,
      gradeOptionsObject,
      sectionOptionsObject,
    },
  } = useContext(OptionContext);
  const { checkHaveAccess, showLevel, showStream } = useAuthorizationHook();
  const canViewSubject = checkHaveAccess(
    PermissionEnum.VIEW_SUBJECT,
    null,
    "api_level_permission",
  );
  const canViewGradeExam = checkHaveAccess(
    PermissionEnum.VIEW_GRADE_WISE_EXAM,
    null,
    "api_level_permission",
  );

  // fetch grade subject
  useEffect(() => {
    (async () => {
      const canHave = canSelectGradeRelated();
      if (
        fetchGradeSubject &&
        grade_id &&
        year_id &&
        canViewSubject &&
        canHave
      ) {
        await getGradeSubjectsByYear(grade_id, year_id, {
          stream_id,
          level_id,
        });
      }
    })();
  }, [
    grade_id,
    year_id,
    stream_id,
    level_id,
    shouldHaveLevelID,
    shouldHaveStreamID,
    fetchGradeSubject,
  ]);
  // fetch student
  useEffect(() => {
    (async () => {
      if (
        props?.fetchGradeStudent &&
        grade_id &&
        year_id &&
        canSelectGradeRelated()
      ) {
        await getGradeStudentHandler(grade_id, year_id, {
          stream_id,
          level_id,
        });
      }
    })();
  }, [
    props?.grade_id,
    props?.year_id,
    props?.stream_id,
    props?.level_id,
    props?.section_id,
    props?.shouldHaveLevelID,
    props?.shouldHaveStreamID,
    props?.fetchGradeStudent,
  ]);
  // fetch grade exam
  useEffect(() => {
    (async () => {
      if (
        fetchGradeExam &&
        grade_id &&
        year_id &&
        canViewGradeExam &&
        canSelectGradeRelated()
      ) {
        await getGradeExamHandler(grade_id, year_id, {
          level_id,
          stream_id,
        });
      }
    })();
  }, [
    grade_id,
    year_id,
    fetchGradeExam,
    level_id,
    stream_id,
    shouldHaveLevelID,
    shouldHaveStreamID,
  ]);
  // fetch grade teaching list
  useEffect(() => {
    (async () => {
      if (
        fetchGradeTeachingDetails &&
        grade_id &&
        year_id &&
        canSelectGradeRelated()
      ) {
        await getGradeTeachingDetailsHandler(grade_id, year_id, {
          level_id,
          section_id: sectionId,
          stream_id,
        });
      }
    })();
  }, [
    grade_id,
    sectionId,
    year_id,
    fetchGradeTeachingDetails,
    level_id,
    stream_id,
    shouldHaveLevelID,
    shouldHaveStreamID,
  ]);

  const getInformationOptionHandler = (
    type: InformationEnum,
  ): InformationInterface[] => {
    return informationOptions?.filter((e) => e?.category === type);
  };
  const getSectionOptionsHandler = (grade_id: string): SectionInterface[] => {
    if (grade_id) {
      let sections = gradeOptions?.find((e) => e?.id === grade_id)?.sections;
      if (profileDetails?.teaching_details) {
        const assignSections =
          profileDetails?.teaching_details?.find((e) => e?.id == grade_id)
            ?.sections || [];
        sections = sections.filter((e) => {
          return assignSections?.some((_e) => _e?.id == e?.id);
        });
      }
      return sections;
    }
    return [];
  };
  const getGradeLevelOptionsHandler = (grade_id: string): LevelInterface[] => {
    if (grade_id) {
      const levelIds = gradeOptions?.find((e) => e?.id === grade_id)?.level_ids;
      return levelIds?.map((e) => gradeLevelOptionsObject?.[e]);
    }
    return [];
  };
  const getStreamOptionsHandler = (grade_id: string): StreamInterface[] => {
    if (grade_id) {
      const streamIds = gradeOptions?.find((e) => e?.id === grade_id)
        ?.stream_ids;
      return streamIds?.map((e) => streamOptionsObject?.[e]);
    }
    return [];
  };
  const getRackOptionsHandler = (room_id: string): RackInterface[] => {
    if (room_id) {
      return rackOptions?.filter((e) => e?.room_id === room_id);
    }
    return [];
  };
  const getGradeSubjectsByYear = async (
    grade_id: string,
    year_id: string,
    query?: {
      stream_id?: string;
      level_id?: string;
    },
  ): Promise<GradeSubjectInterface[]> => {
    try {
      setGradeSubjectOptions([]);
      if (!grade_id || !year_id) return [];
      let res = await getApi(
        apiUrl.grade.get_subjectsByGradeAndYear(grade_id, year_id),
        { ...query },
      );
      let subjects = res?.data;
      subjects = subjects?.map((e) => {
        return {
          ...e,
          code: typeof e?.code === "string" ? JSON.parse(e?.code) : e?.code,
          credit_hour:
            typeof e?.credit_hour === "string"
              ? JSON.parse(e?.credit_hour)
              : e?.credit_hour,
          full_marks:
            typeof e?.full_marks === "string"
              ? JSON.parse(e?.full_marks)
              : e?.full_marks,
          pass_marks:
            typeof e?.pass_marks === "string"
              ? JSON.parse(e?.pass_marks)
              : e?.pass_marks,
        };
      });
      setGradeSubjectOptions(subjects);
      return subjects;
    } catch (err) {
      return [];
    }
  };
  const getGradeExamHandler = async (
    grade_id: string,
    year_id: string,
    query?: {
      stream_id: string;
      level_id: string;
    },
  ): Promise<GradeExamInterface[]> => {
    try {
      setGradeExamOptions([]);
      let res = await getApi(apiUrl.gradeExam.get_gradeExam, {
        grade_id: grade_id,
        year_id: year_id,
        stream_id: query?.stream_id,
        level_id: query?.level_id,
      });
      setGradeExamOptions(res?.data);
      return res?.data;
    } catch (err) {
      return [];
    }
  };
  const getGradeTeachingDetailsHandler = async (
    grade_id: string,
    year_id: string,
    query?: {
      stream_id: string;
      level_id: string;
      section_id: string;
    },
  ): Promise<TeachingDetailsInterface[]> => {
    try {
      setGradeTeachingList([]);
      let res = await getApi(apiUrl.staff.get_teachingDetails(year_id), {
        grade_id: grade_id,
        year_id: year_id,
        stream_id: query?.stream_id,
        level_id: query?.level_id,
        section_id: query?.section_id,
      });
      setGradeTeachingList(res?.data);
      return res?.data;
    } catch (err) {
      return [];
    }
  };
  const getGradeStudentHandler = async (
    grade_id: string,
    year_id: string,
    query?: {
      stream_id: string;
      level_id: string;
      section_id?: string;
    },
  ): Promise<StudentInterface[]> => {
    try {
      setStudents([]);
      let res = await getApi(apiUrl.student.get_students, {
        grade_id: grade_id,
        year_id: year_id,
        stream_id: query?.stream_id,
        level_id: query?.level_id,
        section_id: query?.section_id,
      });
      setStudents(res?.data);
      return res?.data;
    } catch (err) {
      return [];
    }
  };
  const canSelectGradeRelated = (checkSection?: boolean): boolean => {
    if (!grade_id) return false;
    if (shouldHaveStreamID && !stream_id) {
      return false;
    }
    if (shouldHaveLevelID && !level_id) {
      return false;
    }

    if (checkSection) {
      if (shouldHaveSectionId && !sectionId) {
        return false;
      }
    }

    return true;
  };

  const getDateEventsRangeHandler = async (
    startDate: string,
    endDate: string,
  ): Promise<DateEventRangeInterface[]> => {
    try {
      const res = await getApi(ApiUrl.events.get_lists_dashboard, {
        from: startDate,
        to: endDate,
      });
      const events: EventInterface[] = res?.data;
      const dates = getDateRangeHandler(startDate, endDate);

      return dates?.map((e) => {
        const haveEvent = events?.find(
          (event) =>
            moment(event?.date).format("YYYY-MM-DD") ===
            moment(e).format("YYYY-MM-DD"),
        );
        const isWeekend = profileDetails?.preference?.weekend?.some(
          (day) => day == new Date(e).getDay(),
        );
        return {
          date: e,
          haveEvent: !!(haveEvent || isWeekend),
          title: haveEvent?.title || (isWeekend ? "Weekend" : ""),
          day: DecodeDayValue[new Date(e).getDay()],
          event_type: isWeekend ? EventTypeEnum.HOLIDAY : haveEvent?.event_type,
        };
      });
    } catch (err) {
      console.log("Error:", new Error(err).message);
      return [];
    }
  };

  const getStudentOptionalSubjectsHandler = async (
    gradeDetails: GradeGroupFormFieldInterface,
  ): Promise<{
    [name: string]: string[];
  }> => {
    let data: { [name: string]: string[] } = {};
    try {
      const res = await getApi(ApiUrl.student.get_assignOptionalSubject, {
        ...gradeDetails,
      });
      res?.data?.forEach((e: AssignOptionalSubjectInterface) => {
        if (!data[e?.student_id]) {
          data[e?.student_id] = [...e.subjects];
        } else {
          data[e.student_id].push(...e?.subjects);
        }
      });
    } catch (err) {
      console.log("Error:", new Error(err).message);
    }
    return data;
  };

  const getDistrictOptionsHandler = (province_id: string) => {
    return districtOptions?.filter((e) => e?.province_id === province_id);
  };
  const getLocalLevelOptionsHandler = (districtId: string) => {
    return localLevelOptions?.filter((e) => e?.district_id === districtId);
  };

  const getFormattedGradeLabelHandler = ({
    grade_id,
    level_id,
    section_id,
    showLabel,
    stream_id,
  }: {
    showLabel?: boolean;
    grade_id: string;
    stream_id?: string;
    section_id?: string;
    level_id?: string;
  }): string => {
    const gradeDetails = gradeOptionsObject?.[grade_id];
    const sectionDetails = sectionOptionsObject?.[section_id];
    const streamDetails = streamOptionsObject?.[stream_id];
    const levelDetails = gradeLevelOptionsObject?.[level_id];
    let name = `${showLabel ? "Class" : ""} ${
      gradeDetails?.code || gradeDetails?.name || "Unknown grade"
    }`;
    //  add section details
    if (section_id && sectionDetails) {
      name += `, ${showLabel ? "Section" : ""} ${sectionDetails?.code}`;
    }
    //  add stream  have
    if (stream_id && showStream && streamDetails) {
      name += `, ${showLabel ? "Stream" : ""} ${streamDetails?.name}`;
    }
    //  add level  have
    if (level_id && showLevel && levelDetails) {
      name += `, ${showLabel ? "Level" : ""} ${streamDetails?.name}`;
    }
    return name;
  };

  return {
    gradeSubjectOptions,
    gradeExamOptions,
    students,
    gradeTeachingList,
    canSelectGradeRelated,
    getFormattedGradeLabelHandler,
    getGradeStudentHandler,
    getInformationOptionHandler,
    getSectionOptionsHandler,
    getRackOptionsHandler,
    getGradeExamHandler,
    getStreamOptionsHandler,
    getGradeSubjectsByYear,
    getGradeLevelOptionsHandler,
    getDateEventsRangeHandler,
    getStudentOptionalSubjectsHandler,
    getDistrictOptionsHandler,
    getLocalLevelOptionsHandler,
    getGradeTeachingDetailsHandler,
  };
}

export default UseOptionHook;
