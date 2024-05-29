import React, { useContext } from "react";
import { PageTemplate } from "templates";
import { FilterComponent, MyButton } from "components";
import { Table } from "antd";
import moment from "moment";
import { IconTypeEnum, LanguageTypeEnum, PaymentInterface } from "interfaces";
import { capitalizeAfterSpace, commaSeparator } from "utils";
import { Excel } from "antd-table-saveas-excel";

import { DataContext } from "../context";
import { useDateHook } from "hooks";

function PaymentReportPage() {
  const {
    handlers: { getPaymentReportsHandler },
    paymentReports,
    isPaymentReportLoading,
  } = useContext(DataContext);
  const { systemFormatDate } = useDateHook({
    language: LanguageTypeEnum.ENGLISH,
  });
  const exportHandler = () => {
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
      .addSheet("payment_report")
      .addColumns(TableColumns)
      .addDataSource(paymentReports)
      .saveAs("payment_report.xlsx");
  };

  const onSubmitHandler = (query: any) => {
    getPaymentReportsHandler({
      from: query?.from,
      to: query?.to,
    });
  };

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
      key: 3,
      title: "Invoice No.",
      dataIndex: "invoice",
      ellipse: true,
      render: (_, record: PaymentInterface) => {
        return record.invoice_no || "-";
      },
    },
    {
      key: 9,
      title: "Receipt No.",
      dataIndex: "invoice",
      ellipse: true,
      render: (_, record: PaymentInterface) => {
        return record.receipt_no || "-";
      },
    },
    {
      key: 4,
      title: "Paid at",
      dataIndex: "paid_at",
      ellipse: true,
      render: (text: string) => {
        return `${systemFormatDate(
          moment(text)?.format("YYYY-MM-DD"),
        )} ${moment(text)?.format("hh:mm A")}`;
      },
    },
    {
      key: 5,
      title: "Paid by",
      dataIndex: "type",
      render: (_, record: PaymentInterface) => {
        return record?.paid_by?.name || "-";
      },
    },
    {
      key: 6,
      title: "Method",
      dataIndex: "paid_by.payment_method",
      render: (_, record: PaymentInterface) => {
        return capitalizeAfterSpace(record?.paid_by?.payment_method);
      },
    },
    {
      key: 8,
      title: "Ref. No.",
      dataIndex: "paid_by.payment_method",
      render: (_, record: PaymentInterface) => {
        return record?.paid_by?.ref_number || "-";
      },
    },
    {
      key: 7,
      title: "Amount (Rs.)",
      dataIndex: "amount",
      render: (text: string) => {
        return commaSeparator(text) || "-";
      },
    },
  ];

  return (
    <PageTemplate
      title={"Payment Report"}
      breadcrumb={[
        {
          name: "Bill",
        },
      ]}
    >
      <div className={"flex flex-col gap-2"}>
        <FilterComponent
          inputFields={{
            haveFromToDateFilter: true,
          }}
          submitValidation={{
            isToFromRequired: true,
          }}
          configuration={{
            inputNumberColumns: 6,
            hideSubmitValuesInQuery: true,
            onSubmitHandler,
            doSubmitOnChange: true,
            filterRightChildren: (
              <div>
                {paymentReports?.length > 0 ? (
                  <MyButton
                    name={"Export CSV"}
                    size={"sm"}
                    isOutline
                    iconType={IconTypeEnum.EXCEL}
                    onClick={exportHandler}
                  />
                ) : (
                  <></>
                )}
              </div>
            ),
          }}
        />
        <Table
          loading={isPaymentReportLoading}
          bordered
          dataSource={paymentReports}
          columns={TableColumns}
          pagination={false}
        />
      </div>
    </PageTemplate>
  );
}

export default PaymentReportPage;
