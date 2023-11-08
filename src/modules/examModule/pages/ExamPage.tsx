import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import { MyButton, TableComponent } from "components";
import { IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";

import { ExamColumns } from "../components";
import { DataContext } from "../context";

function ExamPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(DataContext);
  const ExamTypesTable = ExamColumns();

  useEffect(() => {
    getListsHandler();
  }, []);
  return (
    <PageTemplate
      title={"Exam"}
      breadcrumb={[
        {
          name: "Exam",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-end"}>
          <MyButton
            colorType={"primary"}
            name={"Create"}
            iconType={IconTypeEnum.ADD}
            onClick={() => navigate(PageLinks.exam.createExam)}
          />
        </div>
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          column={ExamTypesTable}
          dataSource={lists}
        />
      </div>
    </PageTemplate>
  );
}

export default ExamPage;
