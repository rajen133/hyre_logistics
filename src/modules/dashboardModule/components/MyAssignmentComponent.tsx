import React, { useContext } from "react";
import { DashboardContext } from "context";
import {
  AssignmentInterface,
  AssignmentStatusEnum,
  IconTypeEnum,
} from "interfaces";
import { useDateHook } from "hooks";
import { getIconHelper } from "utils";
import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";
import { MyButton } from "components";
import moment from "moment";

function MyAssignmentComponent() {
  const { myAssignments } = useContext(DashboardContext);
  return (
    <div className={"flex flex-col gap-3 bg-white  rounded-md   p-5"}>
      <div className={"font-displaySemiBold text-[18px]"}>
        My Pending Assignment
      </div>
      <div className={"flex flex-col h-[200px] overflow-y-scroll"}>
        {myAssignments?.length < 1 && (
          <div
            className={
              "bg-blue-50 text-center text-blue-500 text-[14px] rounded-md py-2"
            }
          >
            No assignments
          </div>
        )}
        {myAssignments?.map((e, key) => {
          const isTop = key === 0;
          const isBottom = myAssignments?.length === key + 1;
          return (
            <AssignmentCard
              key={key}
              isBottom={isBottom}
              isTop={isTop}
              assignment={e}
            />
          );
        })}
      </div>
    </div>
  );
}

function AssignmentCard({
  isTop,
  isBottom,
  assignment,
}: {
  isTop: boolean;
  isBottom: boolean;
  assignment: AssignmentInterface;
}) {
  const navigate = useNavigate();
  const onClickHandler = () => {
    navigate(PageLinks.assignments.myWork(assignment?.assignment_id));
  };
  const { systemFormatDate } = useDateHook();
  const AssignmentIcon = getIconHelper(IconTypeEnum.ASSIGNMENT);
  const canSubmitAssignment = () => {
    return !!(
      assignment?.status === AssignmentStatusEnum.PENDING &&
      (assignment?.submit_after_deadline ||
        moment(assignment?.due_date).isAfter(new Date()))
    );
  };
  return (
    <div
      onClick={onClickHandler}
      className={` flex items-center justify-between gap-2 ${
        isTop && "rounded-t-md"
      } ${
        isBottom && "border-none"
      } cursor-pointer hover:bg-gray-50 p-2 border-b-[1px] `}
    >
      <div className={"flex items-center gap-2 "}>
        <div className={"text-blue-500"}>
          <AssignmentIcon />
        </div>
        <div className={"flex flex-col"}>
          <span className={"text-[14px]"}>
            {assignment?.title?.slice(0, 60)}
            {assignment?.title?.length > 60 && "..."}
          </span>
          <div className={"text-[10px] text-gray-500"}>
            Due {systemFormatDate(assignment?.due_date)}
          </div>
        </div>
      </div>
      {canSubmitAssignment() && (
        <div>
          <MyButton
            isOutline
            onClick={onClickHandler}
            name={"Submit"}
            size={"sm"}
          />
        </div>
      )}
    </div>
  );
}

export default MyAssignmentComponent;
