import React, { useContext, useEffect } from "react";

import { AuthWrapper, MyButton, TableComponent } from "components";
import { BusinessPermissionEnum, IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";

import { LoanTableColumn } from "../components";
import { usePageQueryHook } from "hooks";
import { Outlet } from "react-router-dom";
import { PayslipContext } from "../context/PayslipContext";

function PayslipPage() {
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(PayslipContext);
  const { navigateWithReturnURL, staff_id } = usePageQueryHook();

  const TableColumns = LoanTableColumn({ staff_id });

  useEffect(() => {
    getListsHandler({ staff_id });
  }, [staff_id]);
  return (
    <div className={"flex flex-col gap-5"}>
      <div className={"flex justify-end"}>
        <AuthWrapper
          hideChild={true}
          business_permission={BusinessPermissionEnum.STAFF_LOAN_CREATE}
        >
          <MyButton
            onClick={() =>
              navigateWithReturnURL(PageLinks.staff_payslip.generate(staff_id))
            }
            size={"sm"}
            name={"Generate"}
            iconType={IconTypeEnum.GENERATE}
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

export default PayslipPage;
