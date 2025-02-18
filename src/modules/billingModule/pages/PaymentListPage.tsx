import React, { useContext, useEffect, useState } from "react";
import { InvoiceContext } from "../context";
import { PageTemplate } from "templates";
import { FilterComponent, MyButton } from "components";
import { Table } from "antd";
import { useOptionHook, usePageQueryHook } from "hooks";
import moment from "moment";
import { IconTypeEnum, PaymentInterface, YearTypeEnum } from "interfaces";
import { capitalizeAfterSpace, commaSeparator } from "utils";
import { Excel } from "antd-table-saveas-excel";
import { OptionContext } from "context";
import { PaymentBillModel } from "../models";

function PaymentListPage() {
  const { getPaymentHistoryHandler, isPaymentLoading, paymentLists } =
    useContext(InvoiceContext);
  const {
    optionObjects: { gradeOptionsObject, streamOptionsObject },
  } = useContext(OptionContext);
  const { year_id, grade_id, from, to, stream_id, level_id, section_id } =
    usePageQueryHook();
  const query = {
    year: year_id,
    grades: grade_id,
    from,
    to,
    streams: stream_id,
    levels: level_id,
    sections: section_id,
  };
  const { getFormattedGradeLabelHandler } = useOptionHook();
  const [selectedPayment, setSelectedPayment] =
    useState<PaymentInterface>(null);
  useEffect(() => {
    getPaymentHistoryHandler(query);
  }, [year_id, grade_id, from, to, stream_id, level_id]);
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
    let exportTableColumn = tempCols?.filter((e) => e?.key !== 9);
    excel
      .addSheet("payment_history")
      .addColumns(exportTableColumn)
      .addDataSource(paymentLists)

      .saveAs("payment_history.xlsx");
  };

  const tempCols = [
    {
      key: 1,
      title: "S.No.",
      width: 60,
      dataIndex: "key",
      render: (text: any, record: PaymentInterface, index) => {
        return index + 1;
      },
    },
    {
      key: 2,
      title: "Student",
      dataIndex: "invoice",
      ellipse: true,
      render: (text: any, record: PaymentInterface) => {
        return record?.invoice?.invoice?.student?.name || "-";
      },
    },
    {
      key: 10,
      title: "Grade",
      dataIndex: "grade_id",
      ellipse: false,
      render: (text: any, record: PaymentInterface) => {
        const studentDetails = record?.invoice?.invoice?.student;
        const value = gradeOptionsObject[studentDetails?.grade_id]?.name;
        if (studentDetails?.stream_id) {
          value?.concat(
            ` ${streamOptionsObject[studentDetails?.stream_id]?.name}`,
          );
        }
        return getFormattedGradeLabelHandler({
          grade_id: studentDetails?.grade_id,
          showLabel: true,
        });
      },
    },
    {
      key: 3,
      title: "Invoice No.",
      dataIndex: "invoice",
      ellipse: true,
      render: (text: any, record: PaymentInterface) => {
        return record?.invoice_no || "-";
      },
    },
    {
      key: 4,
      title: "Paid at",
      dataIndex: "paid_at",
      ellipse: true,
      render: (text: any, record: PaymentInterface) => {
        return moment(record?.paid_by?.paid_at)?.format("YYYY-MM-DD hh:mm A");
      },
    },
    {
      key: 5,
      title: "Paid by",
      dataIndex: "type",
      render: (text: any, record: PaymentInterface) => {
        return record?.paid_by?.name || "-";
      },
    },
    {
      key: 6,
      title: "Method",
      dataIndex: "paid_by.payment_method",
      render: (text: any, record: PaymentInterface) => {
        return capitalizeAfterSpace(record?.paid_by?.payment_method);
      },
    },
    {
      key: 8,
      title: "Ref. No.",
      dataIndex: "paid_by.payment_method",
      render: (text: any, record: PaymentInterface) => {
        return record?.paid_by?.ref_number || "-";
      },
    },
    {
      key: 7,
      title: "Amount (Rs.)",
      dataIndex: "amount",
      render: (text: any, record: PaymentInterface) => {
        return commaSeparator(record?.amount) || "-";
      },
    },
    {
      key: 9,
      title: "",
      dataIndex: "amount",
      render: (text: any, record: PaymentInterface) => {
        return (
          <div>
            <MyButton
              isOutline
              size={"sm"}
              name={"Receipt"}
              iconType={IconTypeEnum.BILLING}
              onClick={() => setSelectedPayment(record)}
            />
          </div>
        );
      },
    },
  ];

  return (
    <PageTemplate
      title={"Payment History"}
      breadcrumb={[
        {
          name: "Bill",
        },
      ]}
    >
      <div className={"flex flex-col gap-2"}>
        <FilterComponent
          inputFields={{
            haveYearFilter: true,
            haveFromToDateFilter: true,
            haveGradeGroupFilter: true,
            yearType: YearTypeEnum.FISCAL,
          }}
          configuration={{
            inputNumberColumns: 6,
            doSubmitOnChange: true,
            filterRightChildren: (
              <div>
                <MyButton
                  name={"Export"}
                  size={"sm"}
                  isOutline
                  iconType={IconTypeEnum.EXCEL}
                  onClick={exportHandler}
                />
              </div>
            ),
          }}
        />
        <Table
          loading={isPaymentLoading}
          bordered
          dataSource={paymentLists}
          columns={tempCols}
          pagination={false}
        />
        {selectedPayment && (
          <PaymentBillModel
            closeHandler={() => setSelectedPayment(null)}
            paymentDetails={selectedPayment}
          />
        )}
      </div>
    </PageTemplate>
  );
}

export default PaymentListPage;
