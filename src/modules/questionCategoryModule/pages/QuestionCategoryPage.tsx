import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import { AuthWrapper, MyButton, TableComponent } from "components";
import { IconTypeEnum, BusinessPermissionEnum } from "interfaces";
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
          name: "Setup",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-end"}>
          <AuthWrapper
            hideChild
            business_permission={
              BusinessPermissionEnum.QUESTION_CATEGORY_CREATE
            }
          >
            <MyButton
              isOutline
              colorType={"primary"}
              name={"Add"}
              size={"sm"}
              iconType={IconTypeEnum.ADD}
              onClick={() => navigate(PageLinks.questionCategory.create)}
            />
          </AuthWrapper>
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
