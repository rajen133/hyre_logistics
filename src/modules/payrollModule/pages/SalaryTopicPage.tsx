import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { AuthWrapper, MyButton, TableComponent } from "components";
import { PageTemplate } from "templates";

import { SalaryTopicTableColumn } from "../components";
import { SalaryTopicContext } from "../context";
import { BusinessPermissionEnum, IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";

function SalaryTopicPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(SalaryTopicContext);

  const TableColumns = SalaryTopicTableColumn({});

  useEffect(() => {
    getListsHandler({});
  }, []);
  return (
    <PageTemplate
      title={"Salary Topic"}
      breadcrumb={[
        {
          name: "Payroll",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-end"}>
          <AuthWrapper
            hideChild={true}
            business_permission={BusinessPermissionEnum.SALARY_TOPIC_CREATE}
          >
            <MyButton
              onClick={() => navigate(PageLinks.salaryTopics.create)}
              size={"sm"}
              name={"Add"}
              iconType={IconTypeEnum.ADD}
              colorType={"dark_blue"}
            />
          </AuthWrapper>
        </div>
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          column={TableColumns}
          dataSource={lists}
        />
      </div>
    </PageTemplate>
  );
}

export default SalaryTopicPage;
