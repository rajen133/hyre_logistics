import React, { useContext, useRef } from "react";
import { PayslipContext } from "../context";
import { PayslipTemplate } from "contents";
import { PageTemplate } from "templates";
import { FilterComponent, MyButton } from "components";
import { IconTypeEnum, YearTypeEnum } from "interfaces";
import { useReactToPrint } from "react-to-print";
import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";

function PayslipPage() {
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(PayslipContext);
  const onSubmitHandler = (values: any) => {
    getListsHandler({
      staff_id: values?.staff_id,
      year_id: values?.year_id,
      month: values?.month,
    });
  };
  const navigate = useNavigate();
  const payslipRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => payslipRef.current,
  });
  return (
    <PageTemplate title={"Payslip"}>
      <div className={"flex flex-col gap-5 "}>
        <FilterComponent
          inputFields={{
            haveYearFilter: true,
            haveFiscalMonthFilter: true,
            haveStaffFilter: true,
            yearType: YearTypeEnum.FISCAL,
          }}
          submitValidation={{
            isYearRequired: true,
            isFiscalMonthRequired: true,
          }}
          configuration={{
            hideSubmitValuesInQuery: true,
            inputNumberColumns: 5,
            doSubmitOnChange: true,
            onSubmitHandler: onSubmitHandler,
            filterBottomChildren: (
              <div className={"flex justify-end w-full border-t pt-2"}>
                {lists?.length > 0 && !isLoading && (
                  <MyButton
                    iconType={IconTypeEnum.PRINT}
                    name={"Print"}
                    colorType={"dark_blue"}
                    size={"sm"}
                    onClick={() => handlePrint()}
                  />
                )}
              </div>
            ),
            filterRightChildren: (
              <div>
                <MyButton
                  name={"Generate Payslip"}
                  size={"sm"}
                  colorType={"dark_blue"}
                  iconType={IconTypeEnum.GENERATE}
                  onClick={() => navigate(PageLinks.staff_payslip.generate)}
                />
              </div>
            ),
          }}
        />
        {isLoading ? (
          <div className={"text-center text-[14px] text-gray-500"}>
            Loading...
          </div>
        ) : lists?.length < 1 ? (
          <div className={"text-center text-[14px] text-gray-500"}>
            No data found
          </div>
        ) : (
          <div
            style={{
              width: "290mm",
            }}
            ref={payslipRef}
            className={"flex flex-col gap-5 px-10 pt-10"}
          >
            {lists?.map((e, key) => {
              return (
                <>
                  <PayslipTemplate key={key} details={e} />
                  {(key + 1) % 3 == 0 && <div className={"page-break"} />}
                </>
              );
            })}
          </div>
        )}
      </div>
    </PageTemplate>
  );
}

export default PayslipPage;
