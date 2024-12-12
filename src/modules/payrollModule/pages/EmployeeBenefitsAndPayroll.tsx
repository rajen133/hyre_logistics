import React, { useContext, useMemo } from "react";
import { Outlet, useSearchParams } from "react-router-dom";

import { SelectStaffContent } from "contents";
import { TabComponent } from "components";
import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { QueryStringEnum } from "interfaces";
import { OptionContext } from "context";

function EmployeeBenefitsAndPayroll() {
  const {
    options: { staffOptions },
  } = useContext(OptionContext);
  const [query, setQuery] = useSearchParams();
  const selectedStaffId = query.get(QueryStringEnum.STAFF_ID);
  const staffDetails = useMemo(() => {
    return staffOptions?.some((e) => e?.id == selectedStaffId);
  }, [selectedStaffId, staffOptions]);
  return (
    <PageTemplate
      title={"Staff Benefits and Payroll"}
      breadcrumb={[
        {
          name: "Payroll",
        },
      ]}
    >
      <div
        className={
          "grid grid-cols-[300px_auto] divide-x h-full overflow-scroll hideScroll"
        }
      >
        <SelectStaffContent
          onSelectCallback={(details) => {
            query.set(QueryStringEnum.STAFF_ID, details?.id);
            setQuery(query);
          }}
        />
        {staffDetails ? (
          <div className={"flex flex-col gap-4"}>
            <TabComponent
              tabs={[
                {
                  title: "Salary",
                  pathName: "",
                },
                {
                  title: "Insurance",
                  pathName: PageLinks.staff_insurance.list,
                },
                {
                  title: "Loan",
                  pathName: PageLinks.staff_loan.list,
                },
                {
                  title: "Payslip",
                  pathName: PageLinks.staff_payslip.list,
                },
              ]}
            />
            <div className={"px-2"}>
              <Outlet />
            </div>
          </div>
        ) : (
          <div></div>
        )}
      </div>
    </PageTemplate>
  );
}

export default EmployeeBenefitsAndPayroll;
