import React, { useContext, useEffect, useMemo, useState } from "react";

import { Outlet, useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { useAuthorizationHook, usePageQueryHook } from "hooks";
import { IconTypeEnum, LeaveRequestStatusEnum, RoleTypeEnum } from "interfaces";
import {
  FilterComponent,
  MyButton,
  TabComponent,
  TableComponent,
} from "components";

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
  const { date } = usePageQueryHook();

  const [activeTab, setActiveTab] = useState<any>(
    LeaveRequestStatusEnum.PENDING,
  );
  const [activeRowModal, setActiveRowModal] = useState(null);
  const query = {
    all: false,
    date,
  };
  const leaveRequestDetails = useMemo(() => {
    return {
      lists: lists?.filter((e) => e?.status == activeTab),
      count: {
        pending: lists?.filter(
          (e) => e?.status == LeaveRequestStatusEnum.PENDING,
        )?.length,
        approved: lists?.filter(
          (e) => e?.status == LeaveRequestStatusEnum.APPROVED,
        )?.length,
        declined: lists?.filter(
          (e) => e?.status == LeaveRequestStatusEnum.DECLINED,
        )?.length,
      },
    };
  }, [lists, activeTab]);
  useEffect(() => {
    getListsHandler(query);
  }, [date]);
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
          inputFields={{ haveDateFilter: true }}
          configuration={{
            showInLineFilterButton: true,
            doSubmitOnChange: true,
            inputNumberColumns: 4,
            filterRightChildren: canRequestLeave && (
              <div>
                <MyButton
                  onClick={() => navigate(PageLinks.leaveRequest.request)}
                  size={"sm"}
                  isOutline
                  name={"Request"}
                  iconType={IconTypeEnum.ADD}
                />
              </div>
            ),
          }}
        />
        <TabComponent
          control={"state"}
          tabs={[
            {
              title: "Pending",
              pathName: String(LeaveRequestStatusEnum.PENDING),
              count: leaveRequestDetails?.count?.pending,
            },
            {
              title: "Declined",
              pathName: String(LeaveRequestStatusEnum.DECLINED),
              count: leaveRequestDetails?.count?.declined,
            },
            {
              title: "Approved",
              pathName: String(LeaveRequestStatusEnum.APPROVED),
              count: leaveRequestDetails?.count?.approved,
            },
          ]}
          stateControl={{
            activeTab: activeTab,
            setActiveTabHandler(name: any) {
              setActiveTab(name);
            },
          }}
        />
        <TableComponent
          onRowClickHandler={(index, data) => {
            setActiveRowModal(data?.id);
          }}
          column={tableColumns}
          loading={{ isLoading }}
          dataSource={leaveRequestDetails?.lists}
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
