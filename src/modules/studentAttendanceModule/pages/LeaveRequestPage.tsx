import React, { useContext, useEffect, useMemo, useState } from "react";

import { Outlet } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { useAuthorizationHook, usePageQueryHook } from "hooks";
import {
  BusinessPermissionEnum,
  IconTypeEnum,
  LeaveRequestStatusEnum,
  RoleTypeEnum,
} from "interfaces";
import {
  FilterComponent,
  MyButton,
  TabComponent,
  TableComponent,
} from "components";

import {
  StaffLeaveRequestContext,
  StudentLeaveRequestContext,
} from "../context";
import { LeaveRequestDetailsModal } from "../modal";
import { LeaveRequestTableColumns } from "../components";

function LeaveRequestPage({ isForStaff }: { isForStaff?: boolean }) {
  const {
    isLoading: isStudentLeaveRequestLoading,
    lists: studentLeaveRequestLists,
    handlers: { getListsHandler: getStudentLeaveRequestHandler },
  } = useContext(StudentLeaveRequestContext);
  const {
    isLoading: isStaffLeaveRequestLoading,
    lists: staffLeaveRequestLists,
    handlers: { getListsHandler: getStaffLeaveRequestHandler },
  } = useContext(StaffLeaveRequestContext);

  let lists = studentLeaveRequestLists;
  let isLoading = isStudentLeaveRequestLoading;
  let getListsHandler = getStudentLeaveRequestHandler;
  if (isForStaff) {
    lists = staffLeaveRequestLists;
    isLoading = isStaffLeaveRequestLoading;
    getListsHandler = getStaffLeaveRequestHandler;
  }

  const { checkRoleType, checkHaveAccess } = useAuthorizationHook();

  let canRequestLeave = checkRoleType(RoleTypeEnum.STUDENT);
  if (isForStaff) {
    canRequestLeave = checkHaveAccess(
      BusinessPermissionEnum.LEAVE_REQUEST_CREATE,
    );
  }

  const { date, navigateWithReturnURL } = usePageQueryHook();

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
  const tableColumns = LeaveRequestTableColumns({
    openDetailsHandler(id: string) {
      setActiveRowModal(id);
    },
    isForStaff,
  });
  return (
    <PageTemplate
      title={isForStaff ? "Staff Leave Requests" : "Student Leave Requests"}
    >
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
                  onClick={() =>
                    navigateWithReturnURL(
                      isForStaff
                        ? PageLinks.leaveRequest.staffLeaveRequest
                        : PageLinks.leaveRequest.studentLeaveRequest,
                    )
                  }
                  size={"sm"}
                  colorType={"dark_blue"}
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
            isForStaff={isForStaff}
            closeHandler={() => setActiveRowModal(null)}
          />
        )}
        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default LeaveRequestPage;
