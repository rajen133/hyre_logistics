import React, { useContext } from "react";
import {
  BusinessPermissionEnum,
  QuestionCategoryInterface,
  TableColumnInterface,
} from "interfaces";
import { MyMoreOptionButton } from "components";
import { PageLinks } from "routes";
import { useNavigate } from "react-router-dom";
import { DataContext } from "../context";
import { useAuthorizationHook } from "hooks";

function QuestionCategoryTableColumns(): TableColumnInterface<QuestionCategoryInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(DataContext);

  const { checkHaveAccess } = useAuthorizationHook();
  const canDelete = checkHaveAccess(
    BusinessPermissionEnum.QUESTION_CATEGORY_DELETE
  );
  const canEdit = checkHaveAccess(
    BusinessPermissionEnum.QUESTION_CATEGORY_UPDATE
  );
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
              canEdit && {
                name: "Edit",
                handler() {
                  navigate(PageLinks.questionCategory.edit(renderData?.id));
                },
              },

              canDelete && {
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
