import React, { useContext } from "react";
import {
  BankInterface,
  BusinessPermissionEnum,
  TableColumnInterface,
} from "interfaces";
import { MyMoreOptionButton } from "components";
import { PageLinks } from "routes";
import { useNavigate } from "react-router-dom";
import { useAuthorizationHook } from "hooks";
import { BankContext } from "../context";

function BankTableColumns(): TableColumnInterface<BankInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteBankHandler, getBanksHandler },
  } = useContext(BankContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const canDelete = checkHaveAccess(BusinessPermissionEnum.BANK_DELETE);
  const canEdit = checkHaveAccess(BusinessPermissionEnum.BANK_UPDATE);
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
                  navigate(PageLinks.bank.editBank(renderData?.id));
                },
              },
              canDelete && {
                name: "Delete",
                handler() {
                  deleteBankHandler(renderData?.id, {
                    onSuccess(payload?: any): any {
                      getBanksHandler();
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

export default BankTableColumns;
