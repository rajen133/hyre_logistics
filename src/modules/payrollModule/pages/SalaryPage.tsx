import React, { useContext, useEffect } from "react";

import { Outlet } from "react-router-dom";

import { AuthWrapper, MyButton, TableComponent } from "components";
import { IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";

import { SalaryTableColumn } from "../components";
import { SalaryContext } from "../context";
import { usePageQueryHook } from "hooks";

function SalaryPage() {
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(SalaryContext);
  const { navigateWithReturnURL, staff_id } = usePageQueryHook();
  const TableColumns = SalaryTableColumn({ staff_id });

  useEffect(() => {
    getListsHandler({ staff_id });
  }, [staff_id]);
  return (
    <div className={"flex flex-col gap-5"}>
      <div className={"flex justify-end"}>
        {/*TODO: business permission*/}
        <AuthWrapper hideChild={true}>
          <MyButton
            onClick={() => navigateWithReturnURL(PageLinks.staff_salary.create)}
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
      <Outlet />
    </div>
  );
}

export default SalaryPage;
