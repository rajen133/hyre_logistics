import React, { useContext, useMemo, useState } from "react";
import { StudentLeaveRequestContext } from "context";
import {
  IconTypeEnum,
  LeaveRequestInterface,
  LeaveRequestStatusEnum,
} from "interfaces";
import { getIconHelper } from "utils";
import { LeaveRequestDetailsModal } from "contents";
import { UserTableProfile } from "components";

function LeaveRequestComponent() {
  const { lists } = useContext(StudentLeaveRequestContext);
  const LeaveIcon = getIconHelper(IconTypeEnum.LEAVE);

  const pendingLeaveRequests = useMemo(() => {
    return lists?.filter((e) => e?.status === LeaveRequestStatusEnum.PENDING);
  }, [lists]);

  return (
    <div className={"flex flex-col gap-2 bg-white  rounded-md h-full p-5 "}>
      <div
        className={"flex items-center gap-2 font-displaySemiBold text-[16px]"}
      >
        <LeaveIcon />
        Student Leave Request
      </div>
      <div className={"flex flex-col h-[390px] overflow-y-scroll"}>
        {pendingLeaveRequests?.length < 1 && (
          <div
            className={
              "bg-blue-50 text-center text-blue-500 text-[14px] rounded-md py-2"
            }
          >
            No Notices
          </div>
        )}
        {pendingLeaveRequests?.map((e, key) => {
          return <LeaveRequestCard key={key} details={e} />;
        })}
      </div>
    </div>
  );
}

function LeaveRequestCard({ details }: { details: LeaveRequestInterface }) {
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
                firstName: details?.requested_by?.name,
                // profile:details?.requested_by?.
              }}
              configuration={{
                size: "sm",
              }}
            />
            <span className={"text-[12px]"}>{details?.date}</span>
          </div>
          <span className={"text-[14px]  truncate"}>{details?.remarks}</span>
        </div>
      </div>
      {isModalOpen && (
        <LeaveRequestDetailsModal
          onSubmitHandler={() => {
            setModalOpen(false);
          }}
          closeHandler={() => {
            setModalOpen(false);
          }}
          id={details?.id}
          isForStaff={false}
        />
      )}
    </>
  );
}
export default LeaveRequestComponent;
