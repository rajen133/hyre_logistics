import React, { useContext } from "react";
import {
  useLocation,
  useNavigate,
  useNavigation,
  useSearchParams,
} from "react-router-dom";

import { QueryStringEnum, RoleTypeEnum } from "interfaces";
import { useAuthorizationHook } from "./index";
import { AppContext } from "context";

function usePageQueryHooks() {
  const [query, setQuery] = useSearchParams();
  const { checkRoleType } = useAuthorizationHook();
  const {
    state: { profileDetails, pageLimit },
  } = useContext(AppContext);
  const location = useLocation();
  const navigate = useNavigate();
  const isStudent = checkRoleType(RoleTypeEnum.STUDENT);
  const entity = profileDetails?.entity;
  let staff_id = query.get(QueryStringEnum.STAFF_ID);
  let school_id = query.get(QueryStringEnum.SCHOOL);
  let grade_id = query.get(QueryStringEnum.GRADE_ID);
  let level_id = query.get(QueryStringEnum.LEVEL_ID);
  let stream_id = query.get(QueryStringEnum.STREAM_ID);
  let book_id = query.get(QueryStringEnum.BOOK_ID);
  let year_id = query.get(QueryStringEnum.YEAR_ID);
  let section_id = query.get(QueryStringEnum.SECTION_ID);
  let staff_type_id = query.get(QueryStringEnum.STAFF_TYPE_ID);
  let position_id = query.get(QueryStringEnum.POSITION_ID);
  let subject_id = query.get(QueryStringEnum.SUBJECT_ID);
  let date = query.get(QueryStringEnum.DATE);
  let search = query.get(QueryStringEnum.SEARCH);
  let exam_id = query.get(QueryStringEnum.EXAM_ID);
  let event_target_id = query.get(QueryStringEnum.EVENT_TARGET_ID);
  let event_type = query.get(QueryStringEnum.EVENT_TYPE);
  let notice_type_id = query.get(QueryStringEnum.NOTICE_TYPE_ID);
  let question_type = query.get(QueryStringEnum.QUESTION_TYPE);
  let question_category_id = query.get(QueryStringEnum.QUESTION_CATEGORY_ID);
  let exam_type_id = query.get(QueryStringEnum.EXAM_TYPE_ID);
  let leave_request = query.get(QueryStringEnum.LEAVE_REQUEST);
  let from = query.get(QueryStringEnum.FROM);
  let to = query.get(QueryStringEnum.TO);
  let month = query.get(QueryStringEnum.MONTH);
  let dateFilterType = query.get(QueryStringEnum.DATE_FILTER_TYPE);
  let return_url = query.get(QueryStringEnum.RETURN_URL);
  let current_page = parseInt(query.get(QueryStringEnum.CURRENT_PAGE)) || 1;
  if (isStudent) {
    grade_id = entity?.current_grade || grade_id;
    level_id = entity?.current_level || level_id;
    section_id = entity?.current_section || section_id;
    stream_id = entity?.current_stream || stream_id;
    year_id = entity?.current_grade_details?.year_id || year_id;
  }
  const navigateWithReturnURL = (
    to: string,
    returnPath?: string,
    otherQuery?: string,
  ) => {
    navigate({
      pathname: to,
      search: `${query.toString()}&${QueryStringEnum.RETURN_URL}=${
        returnPath || location.pathname
      }&${otherQuery || ""}`,
    });
  };
  const navigateToReturnURL = (path: string) => {
    navigate(return_url || path);
  };
  const setCurrentPageHandler = (index: any) => {
    query.set(QueryStringEnum.CURRENT_PAGE, index);
    setQuery(query);
  };
  const calcSNHandler = (index: number) => {
    return index + 1 + ((current_page || 1) - 1) * pageLimit;
  };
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
    event_type,
    notice_type_id,
    date,
    search,
    question_type,
    question_category_id,
    exam_type_id,
    leave_request,
    from,
    to,
    month,
    return_url,
    current_page,
    dateFilterType,
    school_id,
    staff_id,
    navigateToReturnURL,
    navigateWithReturnURL,
    calcSNHandler,
    setCurrentPageHandler,
  };
}

export default usePageQueryHooks;
