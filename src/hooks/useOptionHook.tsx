import React, { useContext, useEffect, useState } from "react";
import { apiUrl } from "utils";
import { Api } from "services";

import { AppContext, OptionContext } from "context";
import {
  GradeExamInterface,
  GradeSubjectInterface,
  InformationEnum,
  InformationInterface,
  LevelInterface,
  PermissionEnum,
  RackInterface,
  SectionInterface,
  StreamInterface,
  SubjectInterface,
} from "interfaces";
import { useAuthorizationHook } from "./index";

interface PropsInterface {
  gradeID?: string;
  yearID?: string;
  fetchGradeSubject?: boolean;
  fetchGradeExam?: boolean;
}
function UseOptionHook(props?: PropsInterface) {
  const gradeID = props?.gradeID;
  const yearID = props?.yearID;
  const fetchGradeSubject = props?.fetchGradeSubject;
  const fetchGradeExam = props?.fetchGradeExam;
  const { getApi } = Api();
  const {
    state: { profileDetails },
    handlers: { setErrorState },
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
    false,
    "api_level_permission"
  );
  const canViewGradeExam = checkHaveAccess(
    PermissionEnum.VIEW_GRADE_WISE_EXAM,
    false,
    "api_level_permission"
  );

  useEffect(() => {
    (async () => {
      if (fetchGradeSubject && gradeID && yearID && canViewSubject) {
        await getGradeSubjectsByYear(gradeID, yearID);
      }
    })();
  }, [gradeID, yearID, fetchGradeSubject]);
  useEffect(() => {
    (async () => {
      if (fetchGradeExam && gradeID && yearID && canViewGradeExam) {
        await getGradeExamHandler(gradeID, yearID);
      }
    })();
  }, [gradeID, yearID, fetchGradeExam]);

  const getInformationOptionHandler = (
    type: InformationEnum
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
      const streamIds = gradeOptions?.find(
        (e) => e?.id === grade_id
      )?.stream_ids;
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
    section_id?: string
  ) => {
    try {
      setGradeSubjectOptions([]);
      let res = await getApi(
        apiUrl.grade.get_subjectsByGradeAndYear(grade_id, year_id)
      );
      let subjects = res?.data;
      subjects = subjects?.map((e) => {
        return {
          ...e,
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
      if (profileDetails?.teaching_details && section_id) {
        const assignSections =
          profileDetails?.teaching_details?.find((e) => e?.id == grade_id)
            ?.sections || [];
        const assignSubjects = assignSections?.find(
          (e) => e?.id == section_id
        )?.subjects;

        subjects = subjects.filter((e) => {
          return assignSubjects?.some((_e) => _e == e?.id);
        });
      }
      setGradeSubjectOptions(subjects);
    } catch (err) {
      setErrorState(true, err?.message);
    }
  };
  const getGradeExamHandler = async (gradeID: string, yearID: string) => {
    try {
      setGradeExamOptions([]);
      let res = await getApi(apiUrl.gradeExam.get_gradeExam, {
        grade_id: gradeID,
        year_id: yearID,
      });
      setGradeExamOptions(res?.data);
    } catch (err) {
      setErrorState(true, err?.message);
    }
  };

  return {
    gradeSubjectOptions,
    gradeExamOptions,
    getInformationOptionHandler,
    getSectionOptionsHandler,
    getRackOptionsHandler,
    getGradeExamHandler,
    getStreamOptionsHandler,
    getGradeLevelOptionsHandler,
  };
}

export default UseOptionHook;
