import React, { useContext } from "react";
import {
  BusinessPermissionEnum,
  ExamInterface,
  TableColumnInterface,
} from "interfaces";
import { useNavigate } from "react-router-dom";
import { MyMoreOptionButton } from "components";
import { PageLinks } from "routes";
import { OptionContext } from "context";

import { DataContext } from "../context";
import { useAuthorizationHook } from "hooks";

function ExamColumns(query): TableColumnInterface<ExamInterface>[] {
  const navigate = useNavigate();
  const { checkHaveAccess } = useAuthorizationHook();
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(DataContext);
  const {
    optionObjects: { examTypeOptionsObject },
  } = useContext(OptionContext);
  const canEdit = checkHaveAccess(BusinessPermissionEnum.EXAMINATION_UPDATE);
  const canDelete = checkHaveAccess(BusinessPermissionEnum.EXAMINATION_DELETE);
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
              canEdit && {
                name: "Edit",
                handler() {
                  navigate(PageLinks.exam.editExam(renderData?.id));
                },
              },
              canDelete && {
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
