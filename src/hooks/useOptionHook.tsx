import React, { useContext, useEffect, useState } from "react";
import { apiUrl } from "utils";
import { Api } from "services";

import { AppContext, OptionContext } from "context";
import {
  GradeExamInterface,
  GradeGroupFieldInterface,
  GradeSubjectInterface,
  InformationEnum,
  InformationInterface,
  LevelInterface,
  PermissionEnum,
  RackInterface,
  SectionInterface,
  StreamInterface,
} from "interfaces";
import { useAuthorizationHook } from "./index";

interface PropsInterface extends Partial<GradeGroupFieldInterface> {
  fetchGradeSubject?: boolean;
  fetchGradeExam?: boolean;
}
function UseOptionHook(props?: PropsInterface) {
  const grade_id = props?.grade_id;
  const year_id = props?.year_id;
  const stream_id = props?.stream_id;
  const level_id = props?.level_id;
  const shouldHaveLevelID = props?.shouldHaveLevelID;
  const shouldHaveStreamID = props?.shouldHaveStreamID;
  const fetchGradeSubject = props?.fetchGradeSubject;
  const fetchGradeExam = props?.fetchGradeExam;
  const { getApi } = Api();
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const [gradeSubjectOptions, setGradeSubjectOptions] = useState<
    GradeSubjectInterface[]
  >([]);
  const [gradeExamOptions, setGradeExamOptions] = useState<
    GradeExamInterface[]
  >([]);
  const {
    options: { informationOptions, gradeOptions, rackOptions },
    optionObjects: { gradeLevelOptionsObject, streamOptionsObject },
  } = useContext(OptionContext);
  const { checkHaveAccess } = useAuthorizationHook();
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

  useEffect(() => {
    (async () => {
      const canHave = canSelectSubject();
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
  useEffect(() => {
    (async () => {
      if (shouldHaveLevelID && !level_id) return;
      if (shouldHaveStreamID && !stream_id) return;
      if (fetchGradeExam && grade_id && year_id && canViewGradeExam) {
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
      let levels = levelIds?.map((e) => gradeLevelOptionsObject?.[e]);
      return levels;
    }
    return [];
  };
  const getStreamOptionsHandler = (grade_id: string): StreamInterface[] => {
    if (grade_id) {
      const streamIds = gradeOptions?.find((e) => e?.id === grade_id)
        ?.stream_ids;
      let streams = streamIds?.map((e) => streamOptionsObject?.[e]);
      return streams;
    }
    return [];
  };
  const getRackOptionsHandler = (room_id: string): RackInterface[] => {
    if (room_id) {
      const racks = rackOptions?.filter((e) => e?.room_id === room_id);
      return racks;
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
    gradeID: string,
    yearID: string,
    query?: {
      stream_id: string;
      level_id: string;
    },
  ): Promise<GradeExamInterface[]> => {
    try {
      setGradeExamOptions([]);
      let res = await getApi(apiUrl.gradeExam.get_gradeExam, {
        grade_id: gradeID,
        year_id: yearID,
        stream_id: query?.stream_id,
        level_id: query?.level_id,
      });
      setGradeExamOptions(res?.data);
      return res?.data;
    } catch (err) {
      return [];
    }
  };
  const canSelectSubject = () => {
    if (!grade_id) return false;
    if (shouldHaveStreamID && !stream_id) {
      return false;
    }
    if (shouldHaveLevelID && !level_id) {
      return false;
    }
    return true;
  };
  return {
    gradeSubjectOptions,
    gradeExamOptions,
    canSelectSubject,
    getInformationOptionHandler,
    getSectionOptionsHandler,
    getRackOptionsHandler,
    getGradeExamHandler,
    getStreamOptionsHandler,
    getGradeSubjectsByYear,
    getGradeLevelOptionsHandler,
  };
}

export default UseOptionHook;
