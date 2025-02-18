import React, { useContext, useEffect, useMemo, useState } from "react";

import { Outlet } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { useAuthorizationHook, usePageQueryHook } from "hooks";
import {
  BusinessPermissionEnum,
  IconTypeEnum,
  LeaveRequestStatusEnum,
} from "interfaces";
import {
  FilterComponent,
  MyButton,
  TabComponent,
  TableComponent,
} from "components";
import { StaffLeaveRequestContext, StudentLeaveRequestContext } from "context";
import { LeaveRequestDetailsModal } from "contents";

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
  const { entity_id, checkHaveAccess } = useAuthorizationHook();
  let haveViewAccess = true;

  let lists = studentLeaveRequestLists;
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
  const [activeRowModal, setActiveRowModal] = useState(null);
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
  }, [date]);
  const tableColumns = LeaveRequestTableColumns({
    isForStaff,
    query,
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
            onSubmitHandler={() => {
              getListsHandler(query);
              setActiveRowModal(null);
            }}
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
