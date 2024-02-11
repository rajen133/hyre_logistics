import React from "react";
import { useSearchParams } from "react-router-dom";

import { QueryStringEnum } from "interfaces";

function usePageQueryHooks() {
  const [query] = useSearchParams();
  const grade_id = query.get(QueryStringEnum.GRADE_ID);
  const level_id = query.get(QueryStringEnum.LEVEL_ID);
  const stream_id = query.get(QueryStringEnum.STREAM_ID);
  const book_id = query.get(QueryStringEnum.BOOK_ID);
  const year_id = query.get(QueryStringEnum.YEAR_ID);
  const section_id = query.get(QueryStringEnum.SECTION_ID);
  const staff_type_id = query.get(QueryStringEnum.STAFF_TYPE_ID);
  const position_id = query.get(QueryStringEnum.POSITION_ID);
  const subject_id = query.get(QueryStringEnum.SUBJECT_ID);
  const date = query.get(QueryStringEnum.DATE);
  const search = query.get(QueryStringEnum.SEARCH);
  const exam_id = query.get(QueryStringEnum.EXAM_ID);
  const event_target_id = query.get(QueryStringEnum.EVENT_TARGET_ID);
  const event_type_id = query.get(QueryStringEnum.EVENT_TYPE_ID);
  const notice_type_id = query.get(QueryStringEnum.NOTICE_TYPE_ID);
  const question_type_id = query.get(QueryStringEnum.QUESTION_TYPE_ID);
  const question_category_id = query.get(QueryStringEnum.QUESTION_CATEGORY_ID);
  const exam_type_id = query.get(QueryStringEnum.EXAM_TYPE_ID);
  return {
    book_id,
    grade_id,
    level_id,
    stream_id,
    year_id,
    section_id,
    staff_type_id,
    position_id,
    subject_id,
    exam_id,
    event_target_id,
    event_type_id,
    notice_type_id,
    date,
    search,
    question_type_id,
    question_category_id,
    exam_type_id,
  };
}

export default usePageQueryHooks;
