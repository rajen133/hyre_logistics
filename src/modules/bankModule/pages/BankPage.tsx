import React, { useContext, useEffect } from "react";
import { Outlet } from "react-router-dom";

import { PageTemplate } from "templates";
import { TableComponent } from "components";

import { BankContext } from "../context";
import { BankTableColumns } from "../components";

function BankPage() {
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
      <TableComponent
        loading={{
          isLoading: isLoading,
        }}
        column={BankTable}
        dataSource={banks}
      />
      <Outlet />
    </PageTemplate>
  );
}

export default BankPage;
