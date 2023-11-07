import React, { useContext } from "react";
import { TableColumnInterface, ExamTypesInterface } from "interfaces";
import { useNavigate } from "react-router-dom";
import { MyMoreOptionButton } from "components";
import { PageLinks } from "routes";
import { DataContext } from "../context";

function ExamTypesColumns(): TableColumnInterface<ExamTypesInterface>[] {
  const navigate = useNavigate();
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
      title: "Name",
      render(renderData) {
        return <span>{renderData?.name}</span>;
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
                  navigate(PageLinks.examTypes.editExamTypes(renderData?.id));
                },
              },
              {
                name: "Delete",
                handler() {
                  deleteHandler(renderData?.id, {
                    onSuccess(): any {
                      getListsHandler();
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

export default ExamTypesColumns;
