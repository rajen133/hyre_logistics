import React from "react";
import { QueryStringEnum } from "../interfaces";
import { useSearchParams } from "react-router-dom";

function usePageQueryHooks() {
  const [query] = useSearchParams();
  const grade_id = query.get(QueryStringEnum.GRADE_ID);
  const book_id = query.get(QueryStringEnum.BOOK_ID);
  const year_id = query.get(QueryStringEnum.YEAR_ID);
  const section_id = query.get(QueryStringEnum.SECTION_ID);
  const staff_type_id = query.get(QueryStringEnum.STAFF_TYPE_ID);
  const position_id = query.get(QueryStringEnum.POSITION_ID);
  const subject_id = query.get(QueryStringEnum.SUBJECT_ID);
  const date = query.get(QueryStringEnum.DATE);
  const search = query.get(QueryStringEnum.SEARCH);
  const exam_id = query.get(QueryStringEnum.EXAM);
  const event_target = query.get(QueryStringEnum.EVENT_TARGET);
  const event_type = query.get(QueryStringEnum.EVENT_TYPE);
  const notice_type = query.get(QueryStringEnum.NOTICE_TYPE);
  const question_type = query.get(QueryStringEnum.QUESTION_TYPE);
  const question_category = query.get(QueryStringEnum.QUESTION_CATEGORY);
  const exam_type_id = query.get(QueryStringEnum.EXAM_TYPE);
  return {
    book_id,
    grade_id,
    year_id,
    section_id,
    staff_type_id,
    position_id,
    subject_id,
    exam_id,
    event_target,
    event_type,
    notice_type,
    date,
    search,
    question_type,
    question_category,
    exam_type_id,
  };
}

export default usePageQueryHooks;
