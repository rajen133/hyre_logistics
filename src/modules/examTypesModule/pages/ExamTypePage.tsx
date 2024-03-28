import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import { AuthWrapper, MyButton, TableComponent } from "components";
import { IconTypeEnum, BusinessPermissionEnum } from "interfaces";
import { PageLinks } from "routes";

import { ExamTypesColumns } from "../components";
import { DataContext } from "../context";

function ExamTypePage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(DataContext);
  const ExamTypesTable = ExamTypesColumns();

  useEffect(() => {
    getListsHandler();
  }, []);
  return (
    <PageTemplate
      title={"Exam Type"}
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
            business_permission={BusinessPermissionEnum.EXAM_TYPE_CREATE}
          >
            <MyButton
              isOutline
              colorType={"primary"}
              name={"Add"}
              size={"sm"}
              iconType={IconTypeEnum.ADD}
              onClick={() => navigate(PageLinks.examTypes.createExamTypes)}
            />
          </AuthWrapper>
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

export default ExamTypePage;
