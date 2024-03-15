import React, { useContext, useRef, useState } from "react";

import { FilterComponent, MyButton } from "components";
import { PageTemplate } from "templates";
import { AppContext } from "context";
import { IconTypeEnum, InvoiceInterface, YearTypeEnum } from "interfaces";

import { StudentInvoiceTemplate } from "contents";
import { useReactToPrint } from "react-to-print";

import { InvoiceContext } from "../context";

function GenerateInvoicePage() {
  const [invoice, setInvoice] = useState<InvoiceInterface[]>([]);
  const { generateInvoiceHandler } = useContext(InvoiceContext);
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const invoiceRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => invoiceRef.current,
  });

  const onSubmitHandler = async (query: any) => {
    const payload = {
      year_id: query?.year_id,
      grade_id: query?.grade_id,
      ...(query?.stream_id ? { stream_id: query?.stream_id } : {}),
      ...(query?.level_id ? { level_id: query?.level_id } : {}),
      month: String(query?.month),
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
          }}
          submitValidation={{
            isGradeRequired: true,
            isYearRequired: true,
            isFiscalMonthRequired: true,
          }}
          configuration={{
            hideSubmitValuesInQuery: true,
            onSubmitHandler: onSubmitHandler,
          }}
        />
        {invoice?.length > 0 ? (
          <div>
            <MyButton
              size={"sm"}
              isOutline
              iconType={IconTypeEnum.PRINT}
              onClick={handlePrint}
              name={"Print"}
            />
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
                <div className={"page-break"} />
              </>
            );
          })}
        </div>
      </div>
    </PageTemplate>
  );
}

export default GenerateInvoicePage;
