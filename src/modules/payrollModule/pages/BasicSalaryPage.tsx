import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { AuthWrapper, MyButton, TableComponent } from "components";
import { PageTemplate } from "templates";
import { BusinessPermissionEnum, IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";

import { BasicSalaryTableColumn } from "../components";
import { BasicSalaryContext } from "../context";

function SalaryTopicPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(BasicSalaryContext);

  const TableColumns = BasicSalaryTableColumn({});

  useEffect(() => {
    getListsHandler({});
  }, []);
  return (
    <PageTemplate
      title={"Basic Salary"}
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
            business_permission={BusinessPermissionEnum.BASIC_SALARY_CREATE}
          >
            <MyButton
              onClick={() => navigate(PageLinks.basicSalary.create)}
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
