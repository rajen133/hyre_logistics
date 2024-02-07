import React, { useContext } from "react";
import {
  BusinessPermissionEnum,
  SMSInterface,
  TableColumnInterface,
} from "interfaces";
import { MyMoreOptionButton } from "components";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import { PageLinks } from "routes";

import { decodeTargetNameHandler } from "utils";
import { SMSDataContext } from "../context";
import { useAuthorizationHook } from "hooks";

function SMSTableColumn(query): TableColumnInterface<SMSInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { getListsHandler, deleteHandler },
  } = useContext(SMSDataContext);

  const { checkHaveAccess } = useAuthorizationHook();
  const canDelete = checkHaveAccess(BusinessPermissionEnum.SMS_DELETE);
  const canEdit = checkHaveAccess(BusinessPermissionEnum.SMS_UPDATE);

  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },

    {
      title: "Message",
      render(renderData) {
        return <span>{renderData?.message}</span>;
      },
    },
    {
      title: "Target",
      render(renderData) {
        return <span>{decodeTargetNameHandler(renderData?.target)}</span>;
      },
    },
    {
      title: "Date",
      render(renderData) {
        return <span>{moment(renderData?.date).format("DD MMM YYYY")}</span>;
      },
    },

    {
      title: "Action",
      render(renderData) {
        return (
          <MyMoreOptionButton
            options={[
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

export default SMSTableColumn;
