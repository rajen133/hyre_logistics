import React, { useContext, useMemo } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./styles.css";
import { DashboardContext } from "context";
import { EventTypeEnum } from "interfaces";
import moment from "moment";

function CalendarComponent() {
  const {
    events,
    handlers: { getEventHandler },
  } = useContext(DashboardContext);
  const eventLists = useMemo(() => {
    return events;
  }, [events]);
  return (
    <div
      className={"grid grid-cols-12 flex-col gap-3 bg-white  rounded-md p-5 "}
    >
      <div className={"col-span-7"}>
        <Calendar
          tileContent={({ date, view }) => {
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
                    className={`flex items-center justify-center border-2 border-white h-full w-full ${
                      haveHoliday ? "bg-red-500" : "bg-blue-500"
                    }   overflow-hidden flex-1 gap-1 absolute rounded-md top-0 left-0 right-0 text-white`}
                  >
                    {date.getDate()}
                  </div>
                );
              } else {
                return null;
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
