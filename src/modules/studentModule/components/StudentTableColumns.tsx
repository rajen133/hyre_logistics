import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";

import {
  BusinessPermissionEnum,
  StudentInterface,
  TableColumnInterface,
} from "interfaces";
import { MyMoreOptionButton, UserTableProfile } from "components";
import { PageLinks } from "routes";
import { useAuthorizationHook } from "hooks";

import { StudentContext } from "../context";
import { AppContext } from "context";

function StudentTableColumns(
  pageQuery?: any,
): TableColumnInterface<StudentInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteStudentHandler, getStudentsHandler },
  } = useContext(StudentContext);
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const canDelete = checkHaveAccess(BusinessPermissionEnum.STUDENT_DELETE);
  const canEdit = checkHaveAccess(BusinessPermissionEnum.STUDENT_UPDATE);

  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Name",
      sort: {
        dataIndex: "first_name",
      },
      render(renderData) {
        return (
          <UserTableProfile
            onClick={() =>
              navigate(PageLinks.student.viewStudentDetails(renderData?.id))
            }
            details={{
              firstName: renderData?.first_name,
              middleName: renderData?.middle_name,
              lastName: renderData?.last_name,
              profile: renderData?.image,
            }}
          />
        );
      },
    },
    {
      title: "Grade",
      sort: {
        dataIndex: "grade_id",
      },
      render(renderData) {
        return <>{renderData?.grade_id || "-"}</>;
      },
    },
    {
      title: "Level",
      sort: {
        dataIndex: "level_id",
      },
      render(renderData) {
        return <>{renderData?.level_id || "-"}</>;
      },
    },
    {
      title: "Stream",
      sort: {
        dataIndex: "stream_id",
      },
      render(renderData) {
        return <>{renderData?.stream_id || "-"}</>;
      },
    },
    {
      title: "Section",
      sort: {
        dataIndex: "section_id",
      },
      render(renderData) {
        return <>{renderData?.section_id || "-"}</>;
      },
    },
    profileDetails?.preference?.features?.show_house && {
      title: "House",
      sort: {
        dataIndex: "house_id",
      },
      render(renderData) {
        return <>{renderData?.house_id || "-"}</>;
      },
    },
    {
      title: "Roll No.",
      sort: {
        dataIndex: "roll_no",
      },
      render(renderData) {
        return <>{renderData?.roll_no || "-"}</>;
      },
    },
    {
      title: "Emergency Contact No.",
      render(renderData) {
        return <>{renderData?.emergency_contact_person_contact_no || "-"}</>;
      },
    },

    {
      title: "Action",
      render(renderData) {
        return (
          <MyMoreOptionButton
            options={[
              {
                name: "View Profile",
                handler() {
                  navigate(
                    PageLinks.student.viewStudentDetails(renderData?.id),
                  );
                },
              },
              canEdit && {
                name: "Edit",
                handler() {
                  navigate(PageLinks.student.editStudent(renderData?.id));
                },
              },
              canDelete && {
                name: "Delete",
                handler() {
                  deleteStudentHandler(renderData?.id, {
                    onSuccess() {
                      getStudentsHandler(pageQuery);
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

export default StudentTableColumns;
