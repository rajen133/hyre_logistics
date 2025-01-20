import React, { useContext, useEffect, useMemo } from "react";

import { FilterComponent, MyButton, TableComponent } from "components";
import {
  IconTypeEnum,
  ProductRequestInterface,
  PurchaseOrderStatusEnum,
} from "interfaces";

import { ProductRequestTableColumn } from "../components";
import { ProductRequestContext } from "../context";
import { PageTemplate } from "templates";
import { Excel } from "antd-table-saveas-excel";
import { commaSeparator } from "utils";
import { OptionContext } from "context";

function SalesReportPage() {
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(ProductRequestContext);
  const {
    optionObjects: { usersOptionsObject, inventoryProductOptionsObject },
  } = useContext(OptionContext);

  const TableColumns = ProductRequestTableColumn({}, true);

  useEffect(() => {
    getListsHandler({ status: PurchaseOrderStatusEnum.APPROVED });
  }, []);

  const inventoryDetails = useMemo(() => {
    let totalAmount = 0,
      qty = 0;

    lists.forEach((e) => {
      totalAmount += e?.total_amount;
      qty += e?.qty;
    });

    return {
      totalAmount,
      qty,
    };
  }, [lists]);

  const exportHandler = () => {
    const TableColumns = [
      {
        key: 1,
        title: "S.No.",
        width: 60,
        dataIndex: "key",
        render: (s, a, index) => {
          return index + 1;
        },
      },
      {
        key: 2,
        title: "User",
        dataIndex: "",
        ellipse: true,
        render: (_, record: ProductRequestInterface) => {
          return usersOptionsObject[record.user_id]?.name || "-";
        },
      },
      {
        key: 3,
        title: "Product Name",
        dataIndex: "",
        ellipse: true,
        render: (_, record: ProductRequestInterface) => {
          return inventoryProductOptionsObject[record.product_id]?.name || "-";
        },
      },
      {
        key: 4,
        title: "Billable",
        dataIndex: "",
        ellipse: true,
        render: (_, record: ProductRequestInterface) => {
          return record?.is_billable ? "Billable" : "Non-billable";
        },
      },
      {
        key: 5,
        title: "Instant Billing",
        dataIndex: "",
        ellipse: true,
        render: (_, record: ProductRequestInterface) => {
          return record?.instant_billing ? "Yes" : "No";
        },
      },
      {
        key: 6,
        title: "Qty.",
        dataIndex: "",
        ellipse: true,
        render: (_, record: ProductRequestInterface) => {
          return record?.qty;
        },
      },
      {
        key: 7,
        title: "Per unit price",
        dataIndex: "",
        ellipse: true,
        render: (_, record: ProductRequestInterface) => {
          return commaSeparator(record?.price_per_unit);
        },
      },
      {
        key: 8,
        title: "Total Amount",
        dataIndex: "",
        ellipse: true,
        render: (_, record: ProductRequestInterface) => {
          return commaSeparator(record?.total_amount);
        },
      },
    ];

    const excel = new Excel();
    excel.defaultTheadCellStyle = {
      background: "f1f1f1",
      color: "black",
      fontSize: 12,
      bold: true,
      border: true,
      v: "center",
      wrapText: true,
    };
    excel
      .addSheet("inventory_sales_report")
      .addColumns(TableColumns)
      .addDataSource(lists)
      .saveAs("inventory_sales_report.xlsx");
  };

  return (
    <PageTemplate
      title={"Inventory Sales Report"}
      breadcrumb={[
        {
          name: "Inventory",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          inputFields={{
            haveFromToDateFilter: true,
            customSelectFields: [
              {
                name: "billable",
                label: "Type",
                options: [
                  {
                    label: "Billable",
                    value: "0",
                  },
                  {
                    label: "Non-Billable",
                    value: "1",
                  },
                ],
              },
            ],
          }}
          configuration={{
            inputNumberColumns: 5,
            onSubmitHandler(query?: any): any {
              getListsHandler({
                status: PurchaseOrderStatusEnum.APPROVED,
                from_date: query?.from,
                to_date: query?.to,
                billable: query?.billable,
              });
            },
            hideSubmitValuesInQuery: true,
            doSubmitOnChange: true,
            filterLeftChildren: lists?.length > 0 && (
              <div className={"flex justify-end"}>
                <MyButton
                  name={"Export CSV"}
                  size={"sm"}
                  isOutline
                  iconType={IconTypeEnum.EXCEL}
                  onClick={exportHandler}
                />
              </div>
            ),
          }}
        />
        <div>
          <TableComponent
            loading={{
              isLoading: isLoading,
            }}
            footer={[
              {
                column_index: 2,
                render(renderData) {
                  return <div className={"font-displaySemiBold"}>Total</div>;
                },
              },
              {
                column_index: 6,
                render(renderData) {
                  return (
                    <div className={"font-displaySemiBold"}>
                      {inventoryDetails?.qty}
                    </div>
                  );
                },
              },
              {
                column_index: 8,
                render(renderData) {
                  return (
                    <div className={"font-displaySemiBold"}>
                      Rs. {commaSeparator(inventoryDetails?.totalAmount)}
                    </div>
                  );
                },
              },
            ]}
            column={TableColumns}
            dataSource={lists}
          />
        </div>
      </div>
    </PageTemplate>
  );
}

export default SalesReportPage;
