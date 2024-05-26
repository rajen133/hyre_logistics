import React from "react";
import {
  AttendanceLedgerInterface,
  AttendanceStatusEnum,
  DateEventRangeInterface,
  EventTypeEnum,
  LanguageTypeEnum,
  TableColumnInterface,
} from "interfaces";
import { useDateHook } from "hooks";
import { UserTableProfile } from "components";
import moment from "moment";

function AttendanceLedgerTableColumn({
  date,
  decodeStatusHandler,
}: {
  date: DateEventRangeInterface[];
  decodeStatusHandler(status: AttendanceStatusEnum): {
    name: string;
    color: string;
  };
}): TableColumnInterface<AttendanceLedgerInterface>[] {
  const { systemFormatDate } = useDateHook({
    language: LanguageTypeEnum.ENGLISH,
  });
  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Name",
      render(renderData, key) {
        return (
          <div className={"min-w-[200px]"}>
            <UserTableProfile
              user_id={renderData?.id}
              details={{
                firstName: renderData?.name,
                profile: renderData?.image,
              }}
            />
          </div>
        );
      },
    },
    ...date?.map((dateEvent) => {
      return {
        title: (
          <div
            title={dateEvent?.title}
            style={{
              color: dateEvent?.haveEvent ? "white" : "",
            }}
            className={
              "flex flex-col  items-center justify-center text-[12px] w-full"
            }
          >
            <div className={"font-displaySemiBold"}>
              {systemFormatDate(dateEvent?.date)}
            </div>
            <div>{dateEvent?.day}</div>
          </div>
        ),
        tableHeadBackgroundColor: dateEvent?.haveEvent
          ? dateEvent?.event_type === EventTypeEnum.HOLIDAY
            ? "#d7231a"
            : "rgba(0, 78, 158)"
          : "transparent",
        render(renderData: AttendanceLedgerInterface) {
          const attendanceStatus = (() => {
            return renderData?.attendances?.find(
              (attendance) =>
                moment(attendance?.date).format("YYYY-MM-DD") ==
                moment(dateEvent?.date).format("YYYY-MM-DD"),
            )?.status;
          })();
          const { name, color } = decodeStatusHandler(attendanceStatus);
          return (
            <div
              style={{
                borderColor: color,
              }}
              className={`border-b-2 text-center py-2 text-[12px]`}
            >
              {name}
            </div>
          );
        },
      };
    }),
  ];
}

export default AttendanceLedgerTableColumn;
