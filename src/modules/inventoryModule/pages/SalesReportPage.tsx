import React, { useContext, useMemo } from "react";

import { FilterComponent, MyButton, TableComponent } from "components";
import {
  IconTypeEnum,
  InventorySalesReportInterface,
  PurchaseOrderStatusEnum,
} from "interfaces";

import { PageTemplate } from "templates";
import { Excel } from "antd-table-saveas-excel";
import { commaSeparator } from "utils";
import { OptionContext } from "context";
import moment from "moment";

import { SalesReportTableColumn } from "../components";
import { ProductRequestContext } from "../context";

function SalesReportPage() {
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(ProductRequestContext);
  const {
    optionObjects: { usersOptionsObject, inventoryProductOptionsObject },
  } = useContext(OptionContext);

  const TableColumns = SalesReportTableColumn();

  const salesReportData = useMemo(() => {
    let totalAmount = 0;
    let quantity = 0;
    const data: InventorySalesReportInterface[] = lists.reduce(
      (previousValue: InventorySalesReportInterface[], currentValue) => {
        const products = currentValue?.product_request?.map((e) => {
          totalAmount += e?.price;
          quantity += e?.quantity;
          return {
            ...e,
            ...currentValue,
          };
        });
        return [...previousValue, ...products];
      },
      [],
    );
    return {
      totalAmount,
      data,
      quantity,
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
        title: "Requested by",
        dataIndex: "",
        ellipse: true,
        render: (_, record: InventorySalesReportInterface) => {
          return usersOptionsObject?.[record.user_id]?.name || "-";
        },
      },
      {
        key: 3,
        title: "Product",
        dataIndex: "",
        ellipse: true,
        render: (_, record: InventorySalesReportInterface) => {
          const productDetails =
            inventoryProductOptionsObject?.[record.product_id];
          return (
            `${productDetails?.name || ""} - ${productDetails?.sku || ""}` || ""
          );
        },
      },
      {
        key: 4,
        title: "Billable",
        dataIndex: "",
        ellipse: true,
        render: (_, record: InventorySalesReportInterface) => {
          return record?.is_billable ? "Billable" : "Non-billable";
        },
      },
      {
        key: 5,
        title: "Approved by",
        dataIndex: "",
        ellipse: true,
        render: (_, record: InventorySalesReportInterface) => {
          return usersOptionsObject?.[record.approved_by]?.name || "";
        },
      },
      {
        key: 6,
        title: "Approved at",
        dataIndex: "",
        ellipse: true,
        render: (_, record: InventorySalesReportInterface) => {
          return moment(record?.approved_at).format("YYYY-MM-DD");
        },
      },
      {
        key: 7,
        title: "Quantity",
        dataIndex: "",
        ellipse: true,
        render: (_, record: InventorySalesReportInterface) => {
          return record?.quantity;
        },
      },
      {
        key: 8,
        title: "Price/unit",
        dataIndex: "",
        ellipse: true,
        render: (_, record: InventorySalesReportInterface) => {
          return commaSeparator(record?.price_per_unit);
        },
      },
      {
        key: 8,
        title: "Amount",
        dataIndex: "",
        ellipse: true,
        render: (_, record: InventorySalesReportInterface) => {
          return commaSeparator(record?.price);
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
      .addDataSource(salesReportData?.data)
      .saveAs("inventory_sales_report.xlsx");
  };

  return (
    <PageTemplate
      title={"Sales Report"}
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
                    value: "true",
                  },
                  {
                    label: "Non-Billable",
                    value: "false",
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
                column_index: 7,
                render(renderData) {
                  return (
                    <div className={"font-displaySemiBold"}>
                      {salesReportData?.quantity}
                    </div>
                  );
                },
              },
              {
                column_index: 9,
                render(renderData) {
                  return (
                    <div className={"font-displaySemiBold"}>
                      Rs. {commaSeparator(salesReportData?.totalAmount)}
                    </div>
                  );
                },
              },
            ]}
            column={TableColumns}
            dataSource={salesReportData?.data}
          />
        </div>
      </div>
    </PageTemplate>
  );
}

export default SalesReportPage;
