import React, { useContext, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import { MyButton, TableComponent } from "components";
import { IconTypeEnum } from "interfaces";

import { BankContext } from "../context";
import { BankTableColumns } from "../components";
import { PageLinks } from "../../../routes";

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
          name: "Bank",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-end"}>
          <MyButton
            colorType={"primary"}
            name={"Create"}
            iconType={IconTypeEnum.ADD}
            onClick={() => navigate(PageLinks.bank.createBank)}
          />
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
