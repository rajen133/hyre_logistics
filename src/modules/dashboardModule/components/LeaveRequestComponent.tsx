import React, { useContext, useMemo, useState } from "react";
import {
  OptionContext,
  StaffLeaveRequestContext,
  StudentLeaveRequestContext,
} from "context";
import { IconTypeEnum, LeaveRequestStatusEnum } from "interfaces";
import { getIconHelper } from "utils";
import { LeaveRequestDetailsModal } from "contents";
import { TabComponent, UserTableProfile } from "components";
import moment from "moment";

function LeaveRequestComponent() {
  const { lists: studentList } = useContext(StudentLeaveRequestContext);
  const { lists: staffList } = useContext(StaffLeaveRequestContext);
  const {
    optionObjects: { usersEntityIdOptionsObject },
  } = useContext(OptionContext);
  const LeaveIcon = getIconHelper(IconTypeEnum.LEAVE);
  const [activeTab, setActiveTab] = useState<any>("staff");
  const studentPendingLeaveRequests = useMemo(() => {
    return studentList?.filter(
      (e) => e?.status === LeaveRequestStatusEnum.PENDING,
    );
  }, [studentList]);
  const staffPendingLeaveRequests = useMemo(() => {
    return staffList?.filter(
      (e) => e?.status === LeaveRequestStatusEnum.PENDING,
    );
  }, [staffList]);

  const isStaffTab = activeTab === "staff";
  const currentLength = isStaffTab
    ? staffPendingLeaveRequests?.length
    : studentPendingLeaveRequests?.length;
  return (
    <div className={"flex flex-col gap-2 bg-white  rounded-md h-full p-3 "}>
      <div
        className={"flex items-center gap-2 font-displaySemiBold text-[16px]"}
      >
        <LeaveIcon />
        Pending Leave Request
      </div>
      <TabComponent
        control={"state"}
        tabs={[
          {
            title: "Staff",
            pathName: "staff",
            count: staffPendingLeaveRequests?.length,
          },
          {
            title: "Student",
            pathName: "student",
            count: studentPendingLeaveRequests?.length,
          },
        ]}
        stateControl={{
          activeTab: activeTab,
          setActiveTabHandler(name: any) {
            setActiveTab(name);
          },
        }}
      />
      <div className={"flex flex-col h-[390px] overflow-y-scroll"}>
        {currentLength < 1 && (
          <div
            className={
              "bg-blue-50 text-center text-blue-500 text-[14px] rounded-md py-2"
            }
          >
            No Leave Requests
          </div>
        )}
        {isStaffTab
          ? staffPendingLeaveRequests?.map((e, key: any) => {
              return (
                <LeaveRequestCard
                  type={activeTab}
                  id={isStaffTab ? e?.batch : e?.id}
                  key={key}
                  details={{
                    reason: e?.remarks,
                    name: usersEntityIdOptionsObject?.[e?.staff_id]?.name,
                    role: usersEntityIdOptionsObject?.[e?.staff_id]?.type,
                    requestedDate: e?.request_date,
                  }}
                />
              );
            })
          : studentPendingLeaveRequests?.map((e, key: any) => {
              return (
                <LeaveRequestCard
                  type={activeTab}
                  id={e?.id}
                  key={key}
                  details={{
                    reason: e?.remarks,
                    name: e?.requested_by?.name,
                    requestedDate: e?.date,
                  }}
                />
              );
            })}
      </div>
    </div>
  );
}

function LeaveRequestCard({
  details,
  type,
  id,
}: {
  details: {
    requestedDate: string;
    name: string;
    role?: string;
    reason: string;
  };
  type: "student" | "staff";
  id: string;
}) {
  const [isModalOpen, setModalOpen] = useState(false);

  const onClickHandler = () => {
    setModalOpen((e) => !e);
  };
  return (
    <>
      <div
        onClick={onClickHandler}
        className={` flex items-center gap-2   cursor-pointer p-2  border-b-[1px] hover:bg-gray-50`}
      >
        <div className={"flex flex-col gap-2 w-full"}>
          <div className={"flex items-center justify-between"}>
            <UserTableProfile
              details={{
                firstName: details?.name,
                role: details?.role || "student",
              }}
            />
            <span className={"text-[14px]"}>
              {moment(details?.requestedDate).format("YYYY-MM-DD")}
            </span>
          </div>
          <span className={"text-[16px]  truncate"}>{details?.reason}</span>
        </div>
      </div>
      {isModalOpen && (
        <LeaveRequestDetailsModal
          closeHandler={() => {
            setModalOpen(false);
          }}
          isFromDashboard
          propsId={id}
          isForStaff={type === "staff"}
        />
      )}
    </>
  );
}
export default LeaveRequestComponent;
