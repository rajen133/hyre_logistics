import React, { useContext, useEffect } from "react";

import { AuthWrapper, MyButton, TableComponent } from "components";
import { BusinessPermissionEnum, IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";

import { InsuranceTableColumn } from "../components";
import { InsuranceContext } from "../context";
import { usePageQueryHook } from "hooks";
import { Outlet } from "react-router-dom";

function InsurancePage() {
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(InsuranceContext);
  const { navigateWithReturnURL, staff_id } = usePageQueryHook();

  const TableColumns = InsuranceTableColumn({ staff_id });

  useEffect(() => {
    getListsHandler({ staff_id });
  }, [staff_id]);
  return (
    <div className={"flex flex-col gap-5"}>
      <div className={"flex justify-end"}>
        <AuthWrapper
          hideChild={true}
          business_permission={BusinessPermissionEnum.STAFF_INSURANCE_CREATE}
        >
          <MyButton
            onClick={() =>
              navigateWithReturnURL(PageLinks.staff_insurance.create)
            }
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

export default InsurancePage;
