import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import { MyButton, TableComponent } from "components";
import { IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";

import { QuestionCategoryTableColumns } from "../components";
import { DataContext } from "../context";

function QuestionCategoryPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(DataContext);
  const QuestionCategoryTable = QuestionCategoryTableColumns();

  useEffect(() => {
    getListsHandler();
  }, []);
  return (
    <PageTemplate
      title={"Question Category"}
      breadcrumb={[
        {
          name: "Question Category",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-end"}>
          <MyButton
            colorType={"primary"}
            name={"Create"}
            iconType={IconTypeEnum.ADD}
            onClick={() => navigate(PageLinks.questionCategory.create)}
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

export default QuestionCategoryPage;
