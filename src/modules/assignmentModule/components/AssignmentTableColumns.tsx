import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";

import {
  AssignmentInterface,
  BusinessPermissionEnum,
  TableColumnInterface,
} from "interfaces";
import moment from "moment";
import { PageLinks } from "routes";
import { OptionContext } from "context";
import { useAuthorizationHook } from "hooks";
import { MyMoreOptionButton } from "components";

import { AssignmentContext } from "../context";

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
    },
  } = useContext(OptionContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const canEdit = checkHaveAccess(BusinessPermissionEnum.ASSIGNMENT_UPDATE);
  const canView = checkHaveAccess(BusinessPermissionEnum.ASSIGNMENT_VIEW);
  const canDelete = checkHaveAccess(BusinessPermissionEnum.ASSIGNMENT_DELETE);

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
    {
      title: "Grade",
      render(renderData) {
        return <span>{gradeOptionsObject[renderData?.grade_id]?.name}</span>;
      },
    },
    {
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
          <span>{subjectOptionsObject[renderData?.subject_id]?.name}</span>
        );
      },
    },
    {
      title: "Due Date",
      render(renderData) {
        return <>{moment(renderData?.due_date).format("YYYY-MM-DD hh:mm A")}</>;
      },
    },
    {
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
              canView && {
                name: "View",
                handler() {
                  navigate(PageLinks.assignments.details(renderData?.id));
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
