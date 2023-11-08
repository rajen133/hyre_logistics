import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import { MyButton, TableComponent } from "components";
import { IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";

import { GradeExamColumns } from "../components";
import { DataContext } from "../context";

function GradeExamPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(DataContext);
  const GradeExamTable = GradeExamColumns();

  useEffect(() => {
    getListsHandler();
  }, []);
  return (
    <PageTemplate
      title={"Grade Exam"}
      breadcrumb={[
        {
          name: "Grade Exam",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-end"}>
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
