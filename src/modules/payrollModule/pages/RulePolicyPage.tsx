import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { AuthWrapper, MyButton, TableComponent } from "components";
import { PageTemplate } from "templates";
import { BusinessPermissionEnum, IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";

import { RulePolicyContext } from "../context";
import { RulePolicyTableColumn } from "../components";

function RulePolicyPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(RulePolicyContext);

  const TableColumns = RulePolicyTableColumn({});

  useEffect(() => {
    getListsHandler({});
  }, []);
  return (
    <PageTemplate
      title={"Rule Policy"}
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
            business_permission={BusinessPermissionEnum.RULE_POLICY_CREATE}
          >
            <MyButton
              onClick={() => navigate(PageLinks.rulePolicy.create)}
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

export default RulePolicyPage;
