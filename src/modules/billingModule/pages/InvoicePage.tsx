import React, { useContext, useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";

import {
  AuthWrapper,
  FilterComponent,
  MyButton,
  TableComponent,
} from "components";
import { PageTemplate } from "templates";
import { usePageQueryHook } from "hooks";
import {
  BusinessPermissionEnum,
  IconTypeEnum,
  InvoiceInterface,
  YearTypeEnum,
} from "interfaces";

import { InvoiceTableColumn } from "../components";
import { InvoiceContext } from "../context";
import { InvoiceDetailsModel } from "../models";

function InvoicePage() {
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(InvoiceContext);
  const [selectedInvoiceDetails, setInvoiceDetails] =
    useState<InvoiceInterface>();
  const { year_id, grade_id, stream_id, level_id, month } = usePageQueryHook();
  const query = {
    year: year_id,
    grades: grade_id,
    ...(stream_id ? { stream_id } : {}),
    ...(level_id ? { level_id: level_id } : {}),
    months: month,
  };
  const onSelectInvoiceHandler = (invoiceDetails: InvoiceInterface) => {
    if (!invoiceDetails) {
      setInvoiceDetails(null);
    } else {
      setInvoiceDetails(invoiceDetails);
    }
  };
  const TableColumns = InvoiceTableColumn(query, onSelectInvoiceHandler);
  const navigate = useNavigate();
  useEffect(() => {
    getListsHandler(query);
  }, [year_id, grade_id, stream_id, level_id, month, level_id]);
  return (
    <PageTemplate
      title={"Invoice"}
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
          configuration={{
            inputNumberColumns: 6,
            doSubmitOnChange: true,
            filterRightChildren: (
              <AuthWrapper
                hideChild={true}
                business_permission={BusinessPermissionEnum.INVOICE_GENERATE}
              >
                <MyButton
                  iconType={IconTypeEnum.SETTING}
                  colorType={"dark_blue"}
                  name={"Generate"}
                  size={"sm"}
                  onClick={() => navigate(PageLinks.invoice.generate)}
                />
              </AuthWrapper>
            ),
          }}
        />
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          onRowClickHandler={(key, data) => {
            setInvoiceDetails(data);
          }}
          column={TableColumns}
          dataSource={lists}
        />
        {selectedInvoiceDetails && (
          <InvoiceDetailsModel
            invoice={selectedInvoiceDetails}
            onCloseHandler={onSelectInvoiceHandler}
          />
        )}
      </div>
    </PageTemplate>
  );
}

export default InvoicePage;
