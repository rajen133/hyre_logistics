import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { StudentInterface, TableColumnInterface } from "interfaces";
import { MyMoreOptionButton, UserTableProfile } from "components";
import { PageLinks } from "routes";

import { StudentContext } from "../context";

function StudentTableColumns(
  pageQuery?: any
): TableColumnInterface<StudentInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteStudentHandler, getStudentsHandler },
  } = useContext(StudentContext);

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
      title: "Class",
      sort: {
        dataIndex: "grade_id",
      },
      render(renderData) {
        return <>{renderData?.grade_id || "-"}</>;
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
    {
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
                    PageLinks.student.viewStudentDetails(renderData?.id)
                  );
                },
              },
              {
                name: "Edit",
                handler() {
                  navigate(PageLinks.student.editStudent(renderData?.id));
                },
              },
              {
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
