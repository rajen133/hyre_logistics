import React, { useContext, useState } from "react";

import { PageTemplate } from "templates";
import { useOptionHook } from "hooks";
import { FilterComponent, TableComponent } from "components";

import {
  AttendanceStatusEnum,
  DateEventRangeInterface,
  StatusColorEnum,
} from "interfaces";
import { AppContext } from "context";

import { DataContext } from "../context";
import { AttendanceLedgerTableColumn } from "../components";

function AttendanceLedger() {
  const {
    isAttendanceLedgerLoading,
    attendanceLedger,
    handlers: { getAttendanceLedgerHandler },
  } = useContext(DataContext);
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);

  const [dates, setDates] = useState<DateEventRangeInterface[]>([]);

  const { getDateEventsRangeHandler } = useOptionHook();

  const onSubmitHandler = (payload: any) => {
    if (!payload?.from || !payload?.to) return;
    (async () => {
      setLoadingState(true);
      const res = await Promise.all([
        getAttendanceLedgerHandler({
          from: payload?.from,
          to: payload?.to,
          grade_id: payload?.grade_id,
          stream_id: payload?.stream_id,
          year_id: payload?.year_id,
          level_id: payload?.level_id,
          section_id: payload?.section_id,
          subject_id: payload?.subject_id,
        }),
        getDateEventsRangeHandler(payload?.from, payload?.to),
      ]);
      setDates(res?.[1]);
      setLoadingState(false);
    })();
  };

  const decodeAttendanceStatus = (status?: AttendanceStatusEnum) => {
    switch (status) {
      case AttendanceStatusEnum.ABSENT:
        return {
          name: "A",
          color: StatusColorEnum.RED,
          fullName: "Absent",
        };
      case AttendanceStatusEnum.PRESENT:
        return {
          name: "P",
          color: StatusColorEnum.GREEN,
          fullName: "Present",
        };
      case AttendanceStatusEnum.LATE:
        return {
          name: "L",
          color: StatusColorEnum.YELLOW,
          fullName: "Leave",
        };
      default:
        return {
          name: "N/A",
          color: StatusColorEnum.GRAY,
          fullName: "Not Available",
        };
    }
  };

  const TableColumn = AttendanceLedgerTableColumn({
    date: dates,
    decodeStatusHandler: decodeAttendanceStatus,
  });
  return (
    <PageTemplate
      title={"Attendance Ledger"}
      breadcrumb={[
        {
          name: "Report",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          inputFields={{
            haveFromToDateFilter: true,
            haveGradeGroupFilter: true,
            haveAttendanceSubjectFilter: true,
            haveYearFilter: true,
          }}
          submitValidation={{
            isGradeRequired: true,
            isYearRequired: true,
            isToFromRequired: true,
          }}
          configuration={{
            inputNumberColumns: 6,
            doSubmitOnChange: true,
            hideSubmitValuesInQuery: true,
            onSubmitHandler,
          }}
        />
        {isAttendanceLedgerLoading ? (
          <div className={"text-center text-gray-500 text-[14px]"}>
            Loading...
          </div>
        ) : attendanceLedger?.length === 0 || dates?.length == 0 ? (
          <div className={"text-center text-gray-500 text-[14px]"}>
            No report
          </div>
        ) : (
          <>
            <div className={"flex items-center justify-end gap-5 "}>
              {[
                {
                  name: "Event",
                  color: "rgba(0, 78, 158)",
                },
                {
                  name: "Holiday",
                  color: "#d7231a",
                },
              ].map((e, key) => {
                return (
                  <div
                    key={key}
                    className={"flex items-center gap-1 text-[12px]"}
                  >
                    <div
                      className={"w-3 h-3 "}
                      style={{ backgroundColor: e?.color }}
                    ></div>
                    <span>{e?.name}</span>
                  </div>
                );
              })}
            </div>
            <div className={"overflow-x-scroll h-[60vh]"}>
              <TableComponent
                loading={{
                  isLoading: isAttendanceLedgerLoading,
                }}
                column={TableColumn}
                dataSource={attendanceLedger}
              />
            </div>
            <div className={"flex items-center gap-2 "}>
              {[
                AttendanceStatusEnum?.PRESENT,
                AttendanceStatusEnum?.ABSENT,
                AttendanceStatusEnum?.LATE,
                "",
              ].map((e: any, key) => {
                const { name, color, fullName } = decodeAttendanceStatus(e);
                return (
                  <div
                    key={key}
                    className={"border-l-4 px-2 py-1 text-[12px]"}
                    style={{ borderColor: color }}
                  >
                    {name} - {fullName}
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </PageTemplate>
  );
}

export default AttendanceLedger;
