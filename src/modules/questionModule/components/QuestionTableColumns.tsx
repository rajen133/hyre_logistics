import React, { useContext } from "react";

import { PageLinks } from "routes";
import { useNavigate } from "react-router-dom";

import { OptionContext } from "context";
import { MyMoreOptionButton } from "components";
import {
  BusinessPermissionEnum,
  QuestionInterface,
  QuestionTextTypeEnum,
  QuestionTypeEnum,
  TableColumnInterface,
} from "interfaces";

import { DataContext } from "../context";
import { useAuthorizationHook } from "../../../hooks";

function QuestionTableColumns(
  query
): TableColumnInterface<QuestionInterface>[] {
  const navigate = useNavigate();
  const {
    optionObjects: {
      gradeOptionsObject,
      subjectOptionsObject,
      questionCategoryOptionsObject,
    },
  } = useContext(OptionContext);
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(DataContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const canDelete = checkHaveAccess(BusinessPermissionEnum.QUESTION_DELETE);
  const canEdit = checkHaveAccess(BusinessPermissionEnum.QUESTION_UPDATE);

  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Question",
      render(renderData) {
        return (
          <span>
            {renderData?.type === QuestionTextTypeEnum.TEXT ? (
              <div>{renderData?.question}</div>
            ) : (
              <img
                className={"w-[40px] h-[40px] object-cover"}
                src={renderData?.question}
              />
            )}
          </span>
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
      title: "Subject",
      render(renderData) {
        return (
          <span>
            {subjectOptionsObject[renderData?.subject_id]?.name || "-"}
          </span>
        );
      },
    },
    {
      title: "Category",
      render(renderData) {
        return (
          <span>
            {questionCategoryOptionsObject[renderData?.question_category_id]
              ?.name || "-"}
          </span>
        );
      },
    },
    {
      title: "Type",
      render(renderData) {
        return (
          <span>
            {renderData?.question_type_id === QuestionTypeEnum.OBJECTIVE
              ? "Objective"
              : "Subjective"}
          </span>
        );
      },
    },
    {
      title: "Unit",
      render(renderData) {
        return <span>{renderData?.unit}</span>;
      },
    },
    {
      title: "Marks",
      render(renderData) {
        return <span>{renderData?.marks}</span>;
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
                  navigate(PageLinks.question.edit(renderData?.id));
                },
              },
              canDelete && {
                name: "Delete",
                handler() {
                  deleteHandler(renderData?.id, {
                    onSuccess(payload?: any): any {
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

export default QuestionTableColumns;
