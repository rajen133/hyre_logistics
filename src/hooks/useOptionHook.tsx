import React, { useContext, useEffect, useState } from "react";
import { apiUrl } from "utils";
import { Api } from "services";

import { AppContext, OptionContext } from "context";
import {
  GradeExamInterface,
  InformationEnum,
  InformationInterface,
  RackInterface,
  SectionInterface,
  SubjectInterface,
} from "interfaces";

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
    handlers: { setErrorState },
  } = useContext(AppContext);
  const [gradeSubjectOptions, setGradeSubjectOptions] = useState<
    SubjectInterface[]
  >([]);
  const [gradeExamOptions, setGradeExamOptions] = useState<
    GradeExamInterface[]
  >([]);
  const {
    options: { informationOptions, gradeOptions, rackOptions },
  } = useContext(OptionContext);

  useEffect(() => {
    (async () => {
      if (fetchGradeSubject && gradeID && yearID) {
        await getGradeSubjectsByYear(gradeID, yearID);
      }
    })();
  }, [gradeID, yearID, fetchGradeSubject]);
  useEffect(() => {
    (async () => {
      if (fetchGradeExam && gradeID && yearID) {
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
      const sections = gradeOptions?.find((e) => e?.id === grade_id)?.sections;
      return sections;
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
  const getGradeSubjectsByYear = async (gradeID: string, yearID: string) => {
    try {
      setGradeSubjectOptions([]);
      let res = await getApi(
        apiUrl.grade.get_subjectsByGradeAndYear(gradeID, yearID)
      );
      setGradeSubjectOptions(res?.data);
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
  };
}

export default UseOptionHook;
