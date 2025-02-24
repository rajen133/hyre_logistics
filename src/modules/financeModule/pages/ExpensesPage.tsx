import React, { useContext, useEffect } from "react";

import { Outlet, useNavigate } from "react-router-dom";

import { AuthWrapper, MyButton, TableComponent } from "components";
import { PageTemplate } from "templates";
import { BusinessPermissionEnum, IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";

import { ExpensesTableColumn } from "../components";
import { ExpensesContext } from "../context";

function SalaryTopicPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(ExpensesContext);

  const TableColumns = ExpensesTableColumn({});

  useEffect(() => {
    getListsHandler({});
  }, []);
  return (
    <PageTemplate
      title={"Expenses"}
      breadcrumb={[
        {
          name: "Finance",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-end"}>
          <AuthWrapper
            hideChild={true}
            business_permission={BusinessPermissionEnum.BASIC_SALARY_CREATE} // TODO: update permission
          >
            <MyButton
              onClick={() => navigate(PageLinks.expenses.create)}
              size={"sm"}
              name={"Manage"}
              iconType={IconTypeEnum.CONFIGURATION}
              colorType={"dark_blue"}
            />
          </AuthWrapper>
        </div>
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          onRowClickHandler={(key, data) => {
            navigate(PageLinks.expenses.details(data?.id));
          }}
          column={TableColumns}
          dataSource={lists}
        />
        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default SalaryTopicPage;
