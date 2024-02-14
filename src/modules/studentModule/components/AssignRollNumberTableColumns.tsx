import React from "react";
import { useNavigate } from "react-router-dom";

import { StudentInterface, TableColumnInterface } from "interfaces";
import { MyTextField, UserTableProfile } from "components";
import { PageLinks } from "routes";
import { useFormikContext } from "formik";

function AssignRollNumberTableColumns(): TableColumnInterface<StudentInterface>[] {
  const navigate = useNavigate();
  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Name",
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
      title: "Roll No.",
      render(renderData, key) {
        return (
          <div className={"w-[200px]"}>
            <MyTextField
              inputSize={"sm"}
              placeholder={"Enter roll number"}
              name={`students.${key}.roll_no`}
            />
          </div>
        );
      },
    },
  ];
}

export default AssignRollNumberTableColumns;
