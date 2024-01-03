import React, { useContext } from "react";
import { TableColumnInterface, ExamInterface } from "interfaces";
import { useNavigate } from "react-router-dom";
import { MyMoreOptionButton } from "components";
import { PageLinks } from "routes";
import { OptionContext } from "context";

import { DataContext } from "../context";

function ExamColumns(query): TableColumnInterface<ExamInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(DataContext);
  const {
    optionObjects: { examTypeOptionsObject },
  } = useContext(OptionContext);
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
        return <span>{renderData?.name}</span>;
      },
    },
    {
      title: "Exam Type",
      render(renderData) {
        return (
          <span>
            {examTypeOptionsObject?.[renderData?.exam_type_id]?.name || "-"}
          </span>
        );
      },
    },
    {
      title: "Section Wise",
      render(renderData) {
        return <span>{renderData?.section_wise ? "Yes" : "No"}</span>;
      },
    },
    {
      title: "Action",
      render(renderData) {
        return (
          <MyMoreOptionButton
            options={[
              {
                name: "Edit",
                handler() {
                  navigate(PageLinks.exam.editExam(renderData?.id));
                },
              },
              {
                name: "Delete",
                handler() {
                  deleteHandler(renderData?.id, {
                    onSuccess(): any {
                      getListsHandler(query);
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

export default ExamColumns;
