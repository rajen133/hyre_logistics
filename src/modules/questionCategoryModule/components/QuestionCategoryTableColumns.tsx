import React, { useContext } from "react";
import { QuestionCategoryInterface, TableColumnInterface } from "interfaces";
import { MyMoreOptionButton } from "components";
import { PageLinks } from "routes";
import { useNavigate } from "react-router-dom";
import { DataContext } from "../context";

function QuestionCategoryTableColumns(): TableColumnInterface<QuestionCategoryInterface>[] {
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
                  navigate(PageLinks.questionCategory.edit(renderData?.id));
                },
              },

              {
                name: "Delete",
                handler() {
                  deleteHandler(renderData?.id, {
                    onSuccess(payload?: any): any {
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

export default QuestionCategoryTableColumns;
