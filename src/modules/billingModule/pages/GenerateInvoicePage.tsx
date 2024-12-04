import React, { useContext, useRef, useState } from "react";

import {
  AuthWrapper,
  FilterComponent,
  MyButton,
  MyCheckInput,
} from "components";
import { PageTemplate } from "templates";
import { AppContext } from "context";
import {
  BusinessPermissionEnum,
  IconTypeEnum,
  InvoiceInterface,
  YearTypeEnum,
} from "interfaces";

import { StudentInvoiceTemplate } from "contents";
import { useReactToPrint } from "react-to-print";

import { InvoiceContext } from "../context";

function GenerateInvoicePage() {
  const [invoice, setInvoice] = useState<InvoiceInterface[]>([]);
  const { generateInvoiceHandler, onPrintHandler } = useContext(InvoiceContext);
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const invoiceRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => invoiceRef.current,
  });

  const onPrintSubmitHandler = () => {
    handlePrint();
    onPrintHandler({
      invoice_ids: invoice?.map((e) => e?.id),
    });
  };
  const onSubmitHandler = async (query: any) => {
    const payload = {
      year_id: query?.year_id,
      grade_id: query?.grade_id,
      deduct_from_deposit: query?.deduct_from_deposit,
      ...(query?.stream_id ? { stream_id: query?.stream_id } : {}),
      ...(query?.level_id ? { level_id: query?.level_id } : {}),
      month: String(query?.month),
      ...(query?.send_push_notification
        ? { send_push_notification: query?.send_push_notification }
        : {}),
      ...(query?.send_sms ? { send_sms: query?.send_sms } : {}),
      ...(query?.date_bs_name_default
        ? { due_date: query?.date_bs_name_default }
        : {}),
      ...(query?.date ? { due_date_value: query?.date } : {}),
    };
    setLoadingState(true);
    const res = await generateInvoiceHandler(payload);
    setInvoice(res);
    setLoadingState(false);
  };

  return (
    <PageTemplate
      title={"Generate Invoice"}
      breadcrumb={[
        {
          name: "Billing",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          inputFields={{
            haveFiscalMonthFilter: true,
            haveGradeGroupFilter: true,
            haveYearFilter: true,
            yearType: YearTypeEnum.FISCAL,
            hideSectionFilter: true,
            haveDateFilter: true,
          }}
          submitValidation={{
            isGradeRequired: true,
            isYearRequired: true,
            isFiscalMonthRequired: true,
          }}
          custom_label={{
            forDate: "Due Date",
          }}
          configuration={{
            inputNumberColumns: 4,
            hideSubmitValuesInQuery: true,
            filterButtonIcon: IconTypeEnum.GENERATE,
            filterButtonTitle: "Generate",
            filterBottomChildren: (
              <div className={"flex items-center gap-4"}>
                <MyCheckInput
                  valueTypeBoolean
                  inputSize={"sm"}
                  name={"send_push_notification"}
                  label={"Send push notification"}
                />
                <MyCheckInput
                  valueTypeBoolean
                  inputSize={"sm"}
                  name={"send_sms"}
                  label={"Send SMS"}
                />
                <MyCheckInput
                  valueTypeBoolean
                  inputSize={"sm"}
                  name={"deduct_from_deposit"}
                  label={"Deduct from deposit"}
                />
              </div>
            ),
            onSubmitHandler: onSubmitHandler,
          }}
        />

        {invoice?.length > 0 ? (
          <div className={"border-b-2 pb-2"}>
            <AuthWrapper
              hideChild
              business_permission={BusinessPermissionEnum.INVOICE_PRINT}
            >
              <MyButton
                size={"sm"}
                isOutline
                iconType={IconTypeEnum.PRINT}
                onClick={onPrintSubmitHandler}
                name={"Print"}
              />
            </AuthWrapper>
          </div>
        ) : (
          <></>
        )}

        <div
          className={"flex flex-col gap-10"}
          ref={invoiceRef}
          style={{
            width: "210mm",
          }}
        >
          {invoice?.map((e, key) => {
            return (
              <>
                <StudentInvoiceTemplate invoice={e} key={key} />
                {key % 2 !== 0 && <div className={"page-break"} />}
              </>
            );
          })}
        </div>
      </div>
    </PageTemplate>
  );
}

export default GenerateInvoicePage;
