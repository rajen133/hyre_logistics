import React, { useContext, useEffect, useState } from "react";

import { FilterComponent, MyButton, TableComponent } from "components";
import { PageTemplate } from "templates";

import { InventoryReportTableColumn } from "../components";
import { ReportContext } from "../context";
import { IconTypeEnum, InventoryReportInterface } from "interfaces";
import { ProductReportDetailsModal } from "../modal";
import { OptionContext } from "context";
import { Excel } from "antd-table-saveas-excel";

function InventoryReportPage() {
  const {
    inventoryReport,
    getInventoryReportHandler,
    isInventoryReportLoading,
  } = useContext(ReportContext);
  const {
    options: { inventoryProductOptions },
  } = useContext(OptionContext);

  const TableColumns = InventoryReportTableColumn({});
  const [selectedProduct, setSelectedProduct] =
    useState<InventoryReportInterface>();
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
        title: "Product",
        dataIndex: "",
        ellipse: true,
        render: (_, record: InventoryReportInterface) => {
          return `${record?.product?.name || ""} (${
            record?.product?.sku || ""
          })`;
        },
      },
      {
        key: 3,
        title: "Opening Stock",
        dataIndex: "",
        ellipse: true,
        render: (_, record: InventoryReportInterface) => {
          return record?.opening || 0;
        },
      },
      {
        key: 4,
        title: "Stock In",
        dataIndex: "",
        ellipse: true,
        render: (_, record: InventoryReportInterface) => {
          return record?.in || 0;
        },
      },
      {
        key: 5,
        title: "Stock Out",
        dataIndex: "",
        ellipse: true,
        render: (_, record: InventoryReportInterface) => {
          return record?.out || 0;
        },
      },
      {
        key: 6,
        title: "Closing Stock",
        dataIndex: "",
        ellipse: true,
        render: (_, record: InventoryReportInterface) => {
          return record?.balance || 0;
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
      .addSheet("inventory_report")
      .addColumns(TableColumns)
      .addDataSource(inventoryReport)
      .saveAs("inventory_report.xlsx");
  };

  useEffect(() => {
    (async () => {
      await getInventoryReportHandler({});
    })();
  }, [inventoryProductOptions]);

  return (
    <PageTemplate
      title={"Inventory Report"}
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
          }}
          configuration={{
            doSubmitOnChange: true,
            inputNumberColumns: 4,
            hideSubmitValuesInQuery: true,
            async onSubmitHandler(query) {
              await getInventoryReportHandler({
                from: query?.from,
                to: query?.to,
              });
            },
            filterLeftChildren: inventoryReport?.length > 0 && (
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
        <TableComponent
          loading={{
            isLoading: isInventoryReportLoading,
          }}
          onRowClickHandler={(key, data) => {
            setSelectedProduct(data);
          }}
          column={TableColumns}
          dataSource={inventoryReport}
        />
        {selectedProduct && (
          <ProductReportDetailsModal
            report={selectedProduct}
            closeHandler={() => {
              setSelectedProduct(undefined);
            }}
          />
        )}
      </div>
    </PageTemplate>
  );
}

export default InventoryReportPage;
