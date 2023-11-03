import React from "react";
import { useNavigate } from "react-router-dom";

import { AssignmentInterface, TableColumnInterface } from "interfaces";
import { MyMoreOptionButton } from "components";
import moment from "moment";
import { PageLinks } from "routes";

function AssignmentTable(
  pageQuery?: any
): TableColumnInterface<AssignmentInterface>[] {
  const navigate = useNavigate();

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
              {
                name: "Edit Details",
                handler() {
                  navigate(
                    PageLinks.assignments.editAssignment(renderData?.id)
                  );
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
