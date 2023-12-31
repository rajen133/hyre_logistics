import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import { MyButton, TableComponent, FilterComponent } from "components";
import { IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";
import { usePageQueryHook } from "hooks";

import { GradeExamColumns } from "../components";
import { DataContext } from "../context";

function GradeExamPage() {
  const navigate = useNavigate();
  const { year_id, grade_id, exam_id } = usePageQueryHook();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(DataContext);
  const query = {
    year_id,
    grade_id,
    exam_id,
  };
  const GradeExamTable = GradeExamColumns(query);

  useEffect(() => {
    getListsHandler(query);
  }, [exam_id, grade_id, year_id]);
  return (
    <PageTemplate
      title={"Grade wise Exam"}
      breadcrumb={[
        {
          name: "Grade wise Exam",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-between items-center"}>
          <FilterComponent haveExamFilter haveYearFilter haveGradeFilter />
          <MyButton
            colorType={"primary"}
            name={"Create"}
            iconType={IconTypeEnum.ADD}
            onClick={() => navigate(PageLinks.gradeExam.createGradeExam)}
          />
        </div>
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          column={GradeExamTable}
          dataSource={lists}
        />
      </div>
    </PageTemplate>
  );
}

export default GradeExamPage;
