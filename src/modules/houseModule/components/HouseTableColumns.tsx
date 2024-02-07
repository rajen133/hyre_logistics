import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { MyMoreOptionButton } from "components";
import {
  HouseInterface,
  BusinessPermissionEnum,
  TableColumnInterface,
} from "interfaces";
import { HouseContext } from "../context";
import { useAuthorizationHook } from "../../../hooks";

function HouseTableColumns(): TableColumnInterface<HouseInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteHouseHandler, getHousesHandler },
  } = useContext(HouseContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const canDelete = checkHaveAccess(BusinessPermissionEnum.HOUSE_DELETE);
  const canEdit = checkHaveAccess(BusinessPermissionEnum.HOUSE_UPDATE);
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
      title: "Code",
      render(renderData) {
        return <span>{renderData?.code}</span>;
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
                  navigate(PageLinks.house.editHouse(renderData?.id));
                },
              },
              canDelete && {
                name: "Delete",
                handler() {
                  deleteHouseHandler(renderData?.id, {
                    onSuccess(payload?: any): any {
                      getHousesHandler();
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

export default HouseTableColumns;
