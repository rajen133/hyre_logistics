import React, { useContext, useRef, useState } from "react";

import { IconTypeEnum, PayslipInterface, YearTypeEnum } from "interfaces";
import { FilterComponent, MyButton } from "components";

import { OptionContext } from "context";

import { PayslipContext } from "../context";
import { PageTemplate } from "templates";
import { PayslipTemplate } from "contents";
import { useReactToPrint } from "react-to-print";
import { PageLinks } from "routes";

function GeneratePaySlipPage() {
  const {
    handlers: { editDetailsHandler },
  } = useContext(PayslipContext);
  const {
    optionObjects: { fiscalYearOptionsObject },
  } = useContext(OptionContext);
  const [payslips, setPayslips] = useState<PayslipInterface[]>([]);
  const payslipRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => payslipRef.current,
  });
  const submitHandler = async (values: any) => {
    let payload = {
      year_id: values?.year_id,
      month: String(values.month),
      payslip_type: "salary",
      fiscal_year: fiscalYearOptionsObject[values?.year_id]?.name,
    };
    editDetailsHandler(payload, null, {
      onSuccess(data) {
        setPayslips(data?.data);
      },
    });
  };

  return (
    <PageTemplate
      title={"Generate Payslip"}
      haveBackPath={{
        path: PageLinks.staff_payslip.list,
        name: "Back",
      }}
    >
      <div className={"flex flex-col "}>
        <FilterComponent
          inputFields={{
            haveFiscalMonthFilter: true,
            haveYearFilter: true,
            yearType: YearTypeEnum.FISCAL,
          }}
          submitValidation={{
            isFiscalMonthRequired: true,
            isYearRequired: true,
          }}
          configuration={{
            hideSubmitValuesInQuery: true,
            showInLineFilterButton: true,
            onSubmitHandler: submitHandler,
            filterButtonIcon: IconTypeEnum.GENERATE,
            filterButtonTitle: "Generate",
            filterBottomChildren: (
              <div className={"flex justify-end border-t pt-1"}>
                {payslips?.length > 1 && (
                  <MyButton
                    colorType={"dark_blue"}
                    name={"Print"}
                    onClick={handlePrint}
                    size={"sm"}
                    iconType={IconTypeEnum.PRINT}
                  />
                )}
              </div>
            ),
          }}
        />

        <div className={"flex flex-col gap-2"}>
          <div
            style={{
              width: "290mm",
            }}
            ref={payslipRef}
            className={"flex flex-col gap-5 px-10 pt-10"}
          >
            {payslips?.map((e, key) => {
              return (
                <>
                  <PayslipTemplate key={key} details={e} />
                  {(key + 1) % 3 == 0 && <div className={"page-break"} />}
                </>
              );
            })}
          </div>
        </div>
      </div>
    </PageTemplate>
  );
}

export default GeneratePaySlipPage;
