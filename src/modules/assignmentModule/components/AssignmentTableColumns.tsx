import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";

import {
  AssignmentInterface,
  AssignmentStatusEnum,
  BusinessPermissionEnum,
  RoleTypeEnum,
  TableColumnInterface,
} from "interfaces";
import moment from "moment";
import { PageLinks } from "routes";
import { OptionContext } from "context";
import { useAuthorizationHook } from "hooks";
import { MyMoreOptionButton } from "components";

import { AssignmentContext } from "../context";
import { decodeAssignmentStatusHandler } from "../helpers";

function AssignmentTable(
  pageQuery?: any
): TableColumnInterface<AssignmentInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteAssignmentHandler, getAssignmentHandler },
  } = useContext(AssignmentContext);
  const {
    optionObjects: {
      gradeOptionsObject,
      subjectOptionsObject,
      sectionOptionsObject,
      streamOptionsObject,
    },
  } = useContext(OptionContext);
  const { checkHaveAccess, checkRoleType } = useAuthorizationHook();
  const canEdit = checkHaveAccess(BusinessPermissionEnum.ASSIGNMENT_UPDATE);
  const canDelete = checkHaveAccess(BusinessPermissionEnum.ASSIGNMENT_DELETE);
  const isStudent = checkRoleType(RoleTypeEnum.STUDENT);
  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Title",
      render(renderData) {
        return <span>{renderData?.title}</span>;
      },
    },
    !isStudent && {
      title: "Grade",
      render(renderData) {
        return <span>{gradeOptionsObject[renderData?.grade_id]?.name}</span>;
      },
    },
    !isStudent && {
      title: "Stream",
      render(renderData) {
        return <span>{streamOptionsObject[renderData?.stream_id]?.name}</span>;
      },
    },
    !isStudent && {
      title: "Section",
      render(renderData) {
        return (
          <span>{sectionOptionsObject[renderData?.section_id]?.name}</span>
        );
      },
    },
    {
      title: "Subject",
      render(renderData) {
        return (
          <span>
            {subjectOptionsObject[renderData?.subject_id]?.name || "-"}
          </span>
        );
      },
    },
    {
      title: "Due Date",
      render(renderData) {
        return <>{moment(renderData?.due_date).format("YYYY-MM-DD hh:mm A")}</>;
      },
    },
    isStudent && {
      title: "Status",
      render(renderData) {
        const { text, color } = decodeAssignmentStatusHandler(
          renderData?.status
        );
        return (
          <div className={"flex items-start justify-start"}>
            <span
              className={"px-2 rounded-sm text-[12px]"}
              style={{ backgroundColor: color, color: "white" }}
            >
              {text}
            </span>
          </div>
        );
      },
    },
    isStudent && {
      title: "Point",
      render(renderData) {
        return (
          <span>
            {renderData?.point || "-"} / {renderData?.total_points}
          </span>
        );
      },
    },
    !isStudent && {
      title: "Submission",
      render(renderData) {
        return (
          <>
            {renderData?.submission_count?.[AssignmentStatusEnum.DONE] || 0}/
            {renderData?.submission_count?.assigned || 0}
          </>
        );
      },
    },
    !isStudent && {
      title: "Points",
      render(renderData) {
        return <>{renderData?.point || "-"}</>;
      },
    },
    {
      title: "Action",
      render(renderData) {
        return (
          <MyMoreOptionButton
            options={[
              {
                name: "View",
                handler() {
                  navigate(
                    PageLinks.assignments.details(
                      isStudent ? renderData?.assignment_id : renderData?.id
                    )
                  );
                },
              },
              canEdit && {
                name: "Edit",
                handler() {
                  navigate(
                    PageLinks.assignments.editAssignment(renderData?.id)
                  );
                },
              },
              canDelete && {
                name: "Delete",
                handler() {
                  deleteAssignmentHandler(renderData?.id, {
                    onSuccess(payload?: any): any {
                      getAssignmentHandler(pageQuery);
                    },
                  });
                },
              },
            ]}
          />
        );
      },
    },
  ];
}

export default AssignmentTable;
