import React, { useContext } from "react";

import { useNavigate } from "react-router-dom";

import {
  LevelInterface,
  BusinessPermissionEnum,
  TableColumnInterface,
} from "interfaces";
import { MyMoreOptionButton } from "components";
import { PageLinks } from "routes";
import { OptionContext } from "context";

import { LevelContext } from "../context";
import { useAuthorizationHook } from "hooks";

function LevelTableColumns(): TableColumnInterface<LevelInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(LevelContext);
  const {
    optionObjects: { gradeOptionsObject },
  } = useContext(OptionContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const canDelete = checkHaveAccess(BusinessPermissionEnum.LEVEL_DELETE);
  const canEdit = checkHaveAccess(BusinessPermissionEnum.LEVEL_UPDATE);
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
      title: "Grades",
      render(renderData) {
        return (
          <span>
            {Array.isArray(renderData?.grades) && renderData?.grades?.length > 0
              ? renderData?.grades
                  ?.map((e) => gradeOptionsObject?.[e]?.name || "")
                  ?.join(", ")
              : ""}
          </span>
        );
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
                  navigate(PageLinks.gradeLevel.edit(renderData?.id));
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

export default LevelTableColumns;
