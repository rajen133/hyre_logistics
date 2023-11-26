import React, { useContext, useEffect, useState } from "react";
import { apiUrl } from "utils";
import { Api } from "services";

import { AppContext, OptionContext } from "context";
import {
  InformationEnum,
  InformationInterface,
  SectionInterface,
  SubjectInterface,
} from "interfaces";

interface PropsInterface {
  gradeID?: string;
  yearID?: string;
  fetchGradeSubject?: boolean;
}
function UseOptionHook(params?: PropsInterface) {
  const gradeID = params?.gradeID;
  const yearID = params?.yearID;
  const fetchGradeSubject = params?.fetchGradeSubject;
  const { getApi } = Api();
  const {
    handlers: { setErrorState },
  } = useContext(AppContext);
  const [gradeSubjectOptions, setGradeSubjectOptions] = useState<
    SubjectInterface[]
  >([]);
  const {
    options: { informationOptions, gradeOptions },
  } = useContext(OptionContext);

  useEffect(() => {
    (async () => {
      if (fetchGradeSubject && gradeID && yearID) {
        await getGradeSubjectsByYear(gradeID, yearID);
      }
    })();
  }, [gradeID, yearID, fetchGradeSubject]);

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

  return {
    gradeSubjectOptions,
    getInformationOptionHandler,
    getSectionOptionsHandler,
  };
}

export default UseOptionHook;
