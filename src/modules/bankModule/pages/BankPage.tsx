import React, { useContext, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import { PageLinks } from "routes";
import { AuthWrapper, MyButton, TableComponent } from "components";
import { IconTypeEnum, BusinessPermissionEnum } from "interfaces";

import { BankContext } from "../context";
import { BankTableColumns } from "../components";

function BankPage() {
  const navigate = useNavigate();
  const {
    banks,
    isLoading,
    handlers: { getBanksHandler },
  } = useContext(BankContext);
  const BankTable = BankTableColumns();

  useEffect(() => {
    getBanksHandler();
  }, []);
  return (
    <PageTemplate
      title={"Bank"}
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
            business_permission={BusinessPermissionEnum.BANK_CREATE}
          >
            <MyButton
              isOutline
              size={"sm"}
              colorType={"primary"}
              name={"Add"}
              iconType={IconTypeEnum.ADD}
              onClick={() => navigate(PageLinks.bank.createBank)}
            />
          </AuthWrapper>
        </div>
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          column={BankTable}
          dataSource={banks}
        />
        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default BankPage;
