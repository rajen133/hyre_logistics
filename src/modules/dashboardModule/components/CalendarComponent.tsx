import React, { useContext, useMemo } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./styles.css";
import { AppContext, DashboardContext } from "context";
import { EventTypeEnum } from "interfaces";
import moment from "moment";

function CalendarComponent() {
  const {
    events,
    handlers: { getEventHandler },
  } = useContext(DashboardContext);
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const weedEnds = profileDetails?.preference?.weekend;
  const eventLists = useMemo(() => {
    return events;
  }, [events]);
  return (
    <div
      className={"grid grid-cols-12 flex-col gap-3 bg-white  rounded-md p-5 "}
    >
      <div className={"col-span-7"}>
        <Calendar
          tileDisabled={() => true}
          tileContent={({ date, view, ...props }) => {
            if (view !== "month") return;
            const selectedDay = moment(date).format("ddd")?.toLowerCase();
            const isWeekend = weedEnds?.some(
              (e) => e?.toLowerCase() == selectedDay
            );
            const isThisMonthDate =
              moment(date).format("MM") ==
              moment(props?.activeStartDate).format("MM");
            const isToday =
              moment().format("DD MMM YYYY") ==
              moment(date).format("DD MMM YYYY");
            if (Object.keys(eventLists).length > 0 && view === "month") {
              const value = eventLists?.[moment(date).format("DD MMM YYYY")];
              if (value) {
                const haveHoliday = value?.some(
                  (e) => e?.event_type === EventTypeEnum.HOLIDAY
                );

                let title = value?.map((e) => e?.title).join(", ");
                return (
                  <div
                    title={title}
                    className={`${
                      isToday
                        ? "dashboard_calendar_tile__active"
                        : "dashboard_calendar_tile"
                    }  ${haveHoliday ? "text-red-500 " : "text-blue-500"} `}
                  >
                    {date.getDate()}
                  </div>
                );
              } else {
                return (
                  <div
                    className={`${
                      isToday
                        ? "dashboard_calendar_tile__active"
                        : "dashboard_calendar_tile"
                    } ${
                      !isThisMonthDate
                        ? "text-gray-300"
                        : isWeekend
                        ? "text-red-500"
                        : isToday
                        ? "text-green-500"
                        : "text-black"
                    }`}
                  >
                    {date.getDate()}
                  </div>
                );
              }
            }
          }}
          calendarType="gregory"
          onActiveStartDateChange={({ activeStartDate }) => {
            let date = moment(activeStartDate).format("YYYY-MM-DD");
            getEventHandler({ date });
          }}
          className={"border-none w-[95%]"}
        />
      </div>
      <div
        className={"col-span-5 flex flex-col gap-5 h-[340px] overflow-y-scroll"}
      >
        {Object?.keys(events)?.length < 1 && (
          <div
            className={
              "bg-blue-50 text-blue-500 text-center text-[14px] rounded-md py-2"
            }
          >
            No Events
          </div>
        )}
        {Object?.keys(events).map((e, key) => {
          return (
            <div className={"flex flex-col gap-2"} key={key}>
              <span className={"text-gray-500 text-[12px]"}>{e} </span>
              <div className={"flex flex-col gap-1"}>
                {events?.[e]?.map((_e, _key) => {
                  const isHoliday = _e?.event_type === EventTypeEnum.HOLIDAY;
                  return (
                    <div
                      className={`text-justify border-l-4 ${
                        isHoliday ? "border-l-red-500" : "border-l-blue-500"
                      }  bg-gray-50 px-2 py-2 text-[14px] cursor-pointer hover:bg-gray-100`}
                      key={_key}
                    >
                      {_e?.title}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CalendarComponent;
