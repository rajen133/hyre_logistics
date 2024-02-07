import React, { useContext } from "react";

import { useNavigate } from "react-router-dom";

import {
  BusinessPermissionEnum,
  StreamInterface,
  TableColumnInterface,
} from "interfaces";
import { MyMoreOptionButton } from "components";
import { PageLinks } from "routes";
import { OptionContext } from "context";

import { StreamContext } from "../context";
import { useAuthorizationHook } from "../../../hooks";

function StreamTableColumns(): TableColumnInterface<StreamInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(StreamContext);
  const {
    optionObjects: { gradeLevelOptionsObject },
  } = useContext(OptionContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const canDelete = checkHaveAccess(BusinessPermissionEnum.STREAM_DELETE);
  const canEdit = checkHaveAccess(BusinessPermissionEnum.STREAM_UPDATE);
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
      title: "Levels",
      render(renderData) {
        return (
          <span>
            {Array.isArray(renderData?.level_id) &&
            renderData?.level_id?.length > 0
              ? renderData?.level_id
                  ?.map((e) => gradeLevelOptionsObject?.[e]?.name || "")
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
                  navigate(PageLinks.stream.edit(renderData?.id));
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

export default StreamTableColumns;
