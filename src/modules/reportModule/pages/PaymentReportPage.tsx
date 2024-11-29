import React, { useContext, useMemo } from "react";
import { PageTemplate } from "templates";
import { FilterComponent, MyButton } from "components";
import { Table } from "antd";
import moment from "moment";
import {
  IconTypeEnum,
  LanguageTypeEnum,
  ParamsStringEnum,
  PaymentInterface,
} from "interfaces";
import { capitalizeAfterSpace, commaSeparator } from "utils";
import { Excel } from "antd-table-saveas-excel";

import { DataContext } from "../context";
import { useDateHook } from "hooks";
import { useParams } from "react-router-dom";

function PaymentReportPage() {
  const {
    handlers: { getPaymentReportsHandler },
    paymentReports,
    isPaymentReportLoading,
  } = useContext(DataContext);
  const { systemFormatDate } = useDateHook({
    language: LanguageTypeEnum.ENGLISH,
  });
  const params = useParams<ParamsStringEnum>();

  const isDailyReport = params.type === "daily";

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
    if (!isDailyReport && !query?.from && !query?.to) {
      return;
    }
    if (isDailyReport && query?.date) {
      getPaymentReportsHandler({
        from: query?.date,
      });
    } else {
      getPaymentReportsHandler({
        from: query?.from,
        to: query?.to,
      });
    }
  };
  const totalAmount = useMemo(() => {
    let total = 0;
    paymentReports?.forEach((e) => {
      total += e?.amount;
    });
    return total;
  }, [paymentReports]);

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
      dataIndex: "paid_by",
      ellipse: true,
      render: (text: string, record: PaymentInterface) => {
        return `${systemFormatDate(
          moment(record?.paid_by?.paid_at)?.format("YYYY-MM-DD"),
        )} ${moment(record?.paid_by?.paid_at)?.format("hh:mm A")}`;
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
      title={isDailyReport ? "Daily Payment Report" : "Payment Report"}
      breadcrumb={[
        {
          name: "Bill",
        },
      ]}
    >
      <div className={"flex flex-col gap-2"}>
        <FilterComponent
          defaultValue={{
            date: isDailyReport ? moment().format("YYYY-MM-DD") : "",
          }}
          inputFields={{
            haveDateFilter: isDailyReport,
            haveDateRangeFilter: !isDailyReport,
          }}
          submitValidation={{
            isDateRequired: true,
          }}
          configuration={{
            inputNumberColumns: 6,
            hideSubmitValuesInQuery: true,
            onSubmitHandler,
            doSubmitOnChange: true,
            filterRightChildren:
              paymentReports?.length > 0 ? (
                <MyButton
                  name={"Export CSV"}
                  size={"sm"}
                  isOutline
                  iconType={IconTypeEnum.EXCEL}
                  onClick={exportHandler}
                />
              ) : (
                <></>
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
        {paymentReports?.length > 0 && (
          <div className={"bg-gray-100 p-4 rounded-md text-[14px]"}>
            Total net amount for the period{" "}
            <span className={"font-displaySemiBold"}>
              {" "}
              Rs. {commaSeparator(totalAmount)}
            </span>
          </div>
        )}
      </div>
    </PageTemplate>
  );
}

export default PaymentReportPage;
