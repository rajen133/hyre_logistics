import React, { useContext } from "react";

import {
  BusinessPermissionEnum,
  DepositInterface,
  RoleTypeEnum,
  TableColumnInterface,
} from "interfaces";
import { MyMoreOptionButton, UserTableProfile } from "components";

import { capitalizeAfterSpace, commaSeparator } from "utils";
import { useAuthorizationHook } from "hooks";
import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";

import { DepositContext } from "../context";

function DepositTableColumn({
  query,
}: {
  query?: any;
}): TableColumnInterface<DepositInterface>[] {
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(DepositContext);

  const { checkHaveAccess } = useAuthorizationHook();
  const navigate = useNavigate();
  const canDelete = checkHaveAccess(BusinessPermissionEnum.BILL_SETTING_DELETE);
  const canEdit = checkHaveAccess(BusinessPermissionEnum.BILL_SETTING_UPDATE);
  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Student",
      render(renderData) {
        return (
          <span>
            <UserTableProfile
              userRole={RoleTypeEnum.STUDENT}
              user_id={renderData?.student_id}
            />
          </span>
        );
      },
    },
    {
      title: "Type",
      render(renderData) {
        return <span>{capitalizeAfterSpace(renderData?.type)}</span>;
      },
    },
    {
      title: "Deposited By",
      render(renderData) {
        return <span>{renderData?.deposited_by || "-"}</span>;
      },
    },
    {
      title: "Amount",
      render(renderData) {
        return <span>Rs. {commaSeparator(renderData?.amount)}</span>;
      },
    },

    // {
    //   title: "Action",
    //   render(renderData) {
    //     return (
    //       <MyMoreOptionButton
    //         options={[
    //           canEdit && {
    //             name: "Edit",
    //             handler() {
    //               navigate(PageLinks.deposit.edit(renderData?.id));
    //             },
    //           },
    //           canDelete && {
    //             name: "Delete",
    //             handler() {
    //               deleteHandler(renderData?.id, {
    //                 onSuccess(): any {
    //                   getListsHandler(query);
    //                 },
    //               });
    //             },
    //           },
    //         ]}
    //       />
    //     );
    //   },
    // },
  ];
}

export default DepositTableColumn;
