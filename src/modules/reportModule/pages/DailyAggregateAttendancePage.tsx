import React, { useContext, useEffect, useMemo } from "react";

import { PageTemplate } from "templates";
import { OptionContext } from "context";
import { FilterComponent, TableComponent } from "components";

import { DataContext } from "../context";
import { DailyAggregateAttendanceTableColumn } from "../components";
import { usePageQueryHook } from "hooks";

function DailyAggregateAttendancePage() {
  const {
    isDailyAggregateAttendanceLoading,
    dailyAggregateAttendance,
    handlers: { getDailyAggregateAttendanceReportHandler },
  } = useContext(DataContext);
  const {
    optionObjects: { gradeLevelOptionsObject, gradeOptionsObject },
  } = useContext(OptionContext);
  const TableColumn = DailyAggregateAttendanceTableColumn();
  const { date } = usePageQueryHook();

  useEffect(() => {
    if (!date) return;

    getDailyAggregateAttendanceReportHandler({
      order_by_grades: true,
      processed: true,
      date: date,
    });
  }, [date]);
  const sortedData = useMemo(() => {
    let tempDailyAggregateAttendance = {
      ...dailyAggregateAttendance,
    };

    // sort by grade priority
    Object.keys(dailyAggregateAttendance).forEach((key) => {
      tempDailyAggregateAttendance[key] = tempDailyAggregateAttendance[
        key
      ].sort((a, b) => {
        return (
          gradeOptionsObject[a?.grade_id]?.priority -
          gradeOptionsObject[b?.grade_id]?.priority
        );
      });
    });

    return tempDailyAggregateAttendance;
  }, [dailyAggregateAttendance]);
  return (
    <PageTemplate
      title={"Daily Aggregate Attendance"}
      breadcrumb={[
        {
          name: "Report",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          inputFields={{
            haveDateFilter: true,
          }}
          submitValidation={{
            isDateRequired: true,
          }}
          configuration={{
            inputNumberColumns: 4,
            doSubmitOnChange: true,
          }}
        />
        {isDailyAggregateAttendanceLoading ? (
          <div className={"text-center text-gray-500 text-[14px]"}>
            Loading...
          </div>
        ) : Object.keys(sortedData)?.length === 0 || !date ? (
          <div className={"text-center text-gray-500 text-[14px]"}>
            No report
          </div>
        ) : (
          Object.keys(sortedData).map((e, key) => {
            return (
              <div key={key} className={"flex flex-col gap-2"}>
                {e !== "none" ? (
                  <div className={"font-displaySemiBold text-[14px]"}>
                    {gradeLevelOptionsObject?.[e]?.name}
                  </div>
                ) : (
                  <></>
                )}
                <TableComponent
                  loading={{
                    isLoading: isDailyAggregateAttendanceLoading,
                  }}
                  column={TableColumn}
                  dataSource={dailyAggregateAttendance?.[e]}
                />
              </div>
            );
          })
        )}
      </div>
    </PageTemplate>
  );
}

export default DailyAggregateAttendancePage;
