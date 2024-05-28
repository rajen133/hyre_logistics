import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import {
  AuthWrapper,
  FilterComponent,
  MyButton,
  TableComponent,
} from "components";
import { IconTypeEnum, BusinessPermissionEnum } from "interfaces";
import { PageLinks } from "routes";
import { usePageQueryHook } from "hooks";

import { QuestionTableColumns } from "../components";
import { DataContext } from "../context";

function QuestionPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(DataContext);
  const {
    grade_id,
    subject_id,
    level_id,
    stream_id,
    question_category_id,
    question_type,
  } = usePageQueryHook();
  const query = {
    grade_id,
    subject_id,
    question_type,
    question_category_id,
    level_id,
    stream_id,
  };
  const QuestionCategoryTable = QuestionTableColumns(query);
  useEffect(() => {
    getListsHandler(query);
  }, [
    grade_id,
    subject_id,
    level_id,
    stream_id,
    question_category_id,
    question_type,
  ]);
  return (
    <PageTemplate title={"Question"}>
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          inputFields={{
            haveGradeGroupFilter: true,
            haveSubjectFilter: true,
            haveQuestionCategoryFilter: true,
            haveQuestionTypeFilter: true,
            hideSectionFilter: true,
          }}
          configuration={{
            inputNumberColumns: 4,
            doSubmitOnChange: true,
            filterRightChildren: (
              <AuthWrapper
                hideChild
                business_permission={BusinessPermissionEnum.QUESTION_CREATE}
              >
                <MyButton
                  name={"Add"}
                  colorType={"dark_blue"}
                  size={"sm"}
                  iconType={IconTypeEnum.ADD}
                  onClick={() => navigate(PageLinks.question.create)}
                />
              </AuthWrapper>
            ),
          }}
        />

        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          column={QuestionCategoryTable}
          dataSource={lists}
        />
      </div>
    </PageTemplate>
  );
}

export default QuestionPage;
