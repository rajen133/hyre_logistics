import React, { useContext } from "react";

import {
  BusinessPermissionEnum,
  InvoiceInterface,
  TableColumnInterface,
} from "interfaces";
import { OptionContext } from "context";
import { useAuthorizationHook } from "hooks";
import { MyMoreOptionButton } from "components";

import { InvoiceContext } from "../context";

function InvoiceTableColumn(
  query: any,
  onViewClick: any,
): TableColumnInterface<InvoiceInterface>[] {
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(InvoiceContext);
  const {
    optionObjects: { gradeOptionsObject, streamOptionsObject },
  } = useContext(OptionContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const canDelete = checkHaveAccess(BusinessPermissionEnum.INVOICE_DELETE);

  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Student Name",
      render(renderData) {
        return <span>{renderData?.invoice?.student?.name}</span>;
      },
    },
    {
      title: "Grade",
      render(renderData) {
        const name = `${gradeOptionsObject[renderData?.grade_id]?.name}`;
        if (renderData?.stream_id) {
          name.concat(` ${streamOptionsObject[renderData?.stream_id]?.name}`);
        }
        return <span>{name}</span>;
      },
    },
    {
      title: "Invoice Generated Date",
      render(renderData) {
        return <span>{renderData?.generated_at || "-"}</span>;
      },
    },
    {
      title: "Invoice Printed Date",
      render(renderData) {
        return <span>{renderData?.printed_at || "-"}</span>;
      },
    },
    {
      title: "Action",
      render(renderData) {
        return (
          <MyMoreOptionButton
            options={[
              {
                name: "View",
                handler() {
                  typeof onViewClick === "function" && onViewClick(renderData);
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

export default InvoiceTableColumn;
