import React, { useContext, useEffect, useState } from "react";

import { Outlet, useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { useAuthorizationHook, usePageQueryHook } from "hooks";
import { IconTypeEnum, RoleTypeEnum } from "interfaces";
import { FilterComponent, MyButton, TableComponent } from "components";

import { LeaveRequestContext } from "../context";
import { LeaveRequestDetailsModal } from "../modal";
import { LeaveRequestTableColumns } from "../components";

function LeaveRequestPage() {
  const {
    isLoading,
    lists,
    handlers: { getListsHandler },
  } = useContext(LeaveRequestContext);
  const { checkRoleType } = useAuthorizationHook();
  const navigate = useNavigate();
  const { leave_request, date } = usePageQueryHook();
  const [activeRowModal, setActiveRowModal] = useState(null);
  const query = {
    all: false,
    status: leave_request,
    date,
  };
  useEffect(() => {
    getListsHandler(query);
  }, [date, leave_request]);
  const canRequestLeave = checkRoleType(RoleTypeEnum.STUDENT);
  const tableColumns = LeaveRequestTableColumns({
    openDetailsHandler(id: string) {
      setActiveRowModal(id);
    },
  });
  return (
    <PageTemplate title={"Leave Requests"}>
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          inputFields={{ haveLeaveRequestFilter: true, haveDateFilter: true }}
          configuration={{
            showInLineFilterButton: true,
            inputNumberColumns: 4,
            filterRightChildren: canRequestLeave && (
              <div>
                <MyButton
                  onClick={() => navigate(PageLinks.leaveRequest.request)}
                  size={"sm"}
                  name={"Request"}
                  iconType={IconTypeEnum.ADD}
                />
              </div>
            ),
          }}
        />
        <TableComponent
          onRowClickHandler={(index, data) => {
            setActiveRowModal(data?.id);
          }}
          column={tableColumns}
          loading={{ isLoading }}
          dataSource={lists}
        />
        {activeRowModal && (
          <LeaveRequestDetailsModal
            id={activeRowModal}
            closeHandler={() => setActiveRowModal(null)}
          />
        )}
        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default LeaveRequestPage;
