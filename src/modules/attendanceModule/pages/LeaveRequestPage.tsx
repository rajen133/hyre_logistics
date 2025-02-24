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
import { StaffLeaveRequestContext, StudentLeaveRequestContext } from "context";

import {
  StaffLeaveRequestTableColumns,
  StudentLeaveRequestTableColumns,
} from "../components";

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
  const { entity_id, checkHaveAccess, checkRoleType } = useAuthorizationHook();
  const isStudent = checkRoleType([RoleTypeEnum.STUDENT]);
  let haveViewAccess = true;

  let lists: any = studentLeaveRequestLists;
  let isLoading = isStudentLeaveRequestLoading;
  let getListsHandler = getStudentLeaveRequestHandler;
  if (isForStaff) {
    lists = staffLeaveRequestLists;
    isLoading = isStaffLeaveRequestLoading;
    getListsHandler = getStaffLeaveRequestHandler;
    haveViewAccess = checkHaveAccess(
      BusinessPermissionEnum.STAFF_LEAVE_REQUEST_VIEW,
    );
  }

  const { date, navigateWithReturnURL } = usePageQueryHook();

  const [activeTab, setActiveTab] = useState<any>(
    LeaveRequestStatusEnum.PENDING,
  );

  const query = {
    all: false,
    date,
    ...(!haveViewAccess ? { staff_id: entity_id } : {}), // don't send it if account have staff_leave_view permission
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
  }, [date, isForStaff]);
  const StaffTableColumns = StaffLeaveRequestTableColumns({
    query,
    status: activeTab,
  });
  const StudentTableColumns = StudentLeaveRequestTableColumns({
    query,
    status: activeTab,
  });
  return (
    <PageTemplate
      title={isForStaff ? "Staff Leave Requests" : "Student Leave Requests"}
      breadcrumb={[
        {
          name: "Leave Request",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          inputFields={{ haveDateFilter: true }}
          configuration={{
            showInLineFilterButton: true,
            doSubmitOnChange: true,
            inputNumberColumns: 4,
            filterRightChildren: (
              <div>
                {(isForStaff || isStudent) && (
                  <MyButton
                    onClick={() =>
                      navigateWithReturnURL(
                        isForStaff
                          ? PageLinks.staffLeaveRequest.create
                          : PageLinks.studentLeaveRequest.create,
                      )
                    }
                    size={"sm"}
                    colorType={"dark_blue"}
                    name={"Request"}
                    iconType={IconTypeEnum.ADD}
                  />
                )}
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
            navigateWithReturnURL(
              isForStaff
                ? PageLinks.staffLeaveRequest.details(data?.batch)
                : PageLinks.studentLeaveRequest.details(data?.id),
            );
          }}
          column={isForStaff ? StaffTableColumns : StudentTableColumns}
          loading={{ isLoading }}
          dataSource={leaveRequestDetails?.lists}
        />
        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default LeaveRequestPage;
