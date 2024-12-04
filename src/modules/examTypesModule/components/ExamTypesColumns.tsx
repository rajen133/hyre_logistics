import React, { useContext } from "react";
import {
  TableColumnInterface,
  ExamTypesInterface,
  BusinessPermissionEnum,
} from "interfaces";
import { useNavigate } from "react-router-dom";
import { MyMoreOptionButton } from "components";
import { PageLinks } from "routes";
import { DataContext } from "../context";
import { useAuthorizationHook } from "hooks";

function ExamTypesColumns(): TableColumnInterface<ExamTypesInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(DataContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const canDelete = checkHaveAccess(BusinessPermissionEnum.EXAM_TYPE_DELETE);
  const canUpdate = checkHaveAccess(BusinessPermissionEnum.EXAM_TYPE_UPDATE);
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
              canUpdate && {
                name: "Edit",
                handler() {
                  navigate(PageLinks.examTypes.editExamTypes(renderData?.id));
                },
              },
              canDelete && {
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
