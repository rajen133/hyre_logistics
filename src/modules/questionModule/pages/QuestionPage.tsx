import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import { FilterComponent, MyButton, TableComponent } from "components";
import { IconTypeEnum } from "interfaces";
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
  const { grade_id, subject_id, question_category, question_type } =
    usePageQueryHook();
  const query = {
    grade_id,
    subject_id,
    question_type,
    question_category_id: question_category,
  };
  const QuestionCategoryTable = QuestionTableColumns(query);
  useEffect(() => {
    getListsHandler(query);
  }, [grade_id, subject_id, question_category, question_type]);
  return (
    <PageTemplate
      title={"Question"}
      breadcrumb={[
        {
          name: "Question",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-between items-center"}>
          <FilterComponent
            haveGradeFilter
            haveSubjectFilter
            haveQuestionCategory
            haveQuestionType
          />
          <MyButton
            colorType={"primary"}
            name={"Create"}
            iconType={IconTypeEnum.ADD}
            onClick={() => navigate(PageLinks.question.create)}
          />
        </div>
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
