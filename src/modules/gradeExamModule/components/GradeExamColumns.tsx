import React, { useContext } from "react";
import { TableColumnInterface, GradeExamInterface } from "interfaces";
import { useNavigate } from "react-router-dom";
import { MyMoreOptionButton } from "components";
import { PageLinks } from "routes";
import { OptionContext } from "context";
import { DataContext } from "../context";

function GradeExamColumns(
  query: any
): TableColumnInterface<GradeExamInterface>[] {
  const navigate = useNavigate();
  const {
    optionObjects: { gradeOptionsObject, yearOptionsObject, examOptionsObject },
  } = useContext(OptionContext);
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(DataContext);
  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Year",
      render(renderData) {
        return (
          <span>{yearOptionsObject[renderData?.year_id]?.name || "-"}</span>
        );
      },
    },
    {
      title: "Grade",
      render(renderData) {
        return (
          <span>{gradeOptionsObject[renderData?.grade_id]?.name || "-"}</span>
        );
      },
    },
    {
      title: "Exam",
      render(renderData) {
        return (
          <span>{examOptionsObject[renderData?.exam_id]?.name || "-"}</span>
        );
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
                    PageLinks.gradeExam.gradeExamDetails(renderData?.id)
                  );
                },
              },
              {
                name: "Edit",
                handler() {
                  navigate(PageLinks.gradeExam.editGradeExam(renderData?.id));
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

export default GradeExamColumns;
