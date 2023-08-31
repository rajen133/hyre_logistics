import React, { useContext } from "react";
import { OptionContext } from "../context";
import {
  InformationEnum,
  InformationInterface,
  QueryStringEnum,
} from "../interfaces";
import { useSearchParams } from "react-router-dom";

function usePageQueryHooks() {
  const [query] = useSearchParams();
  const grade_id = query.get(QueryStringEnum.GRADE_ID);
  const year_id = query.get(QueryStringEnum.YEAR_ID);
  const section_id = query.get(QueryStringEnum.SECTION_ID);
  return {
    grade_id,
    year_id,
    section_id,
  };
}

export default usePageQueryHooks;
