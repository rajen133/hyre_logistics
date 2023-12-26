import React, { useContext } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./styles.css";
import { DashboardContext } from "context";
import { EventTypeEnum } from "interfaces";

function CalendarComponent() {
  const { events } = useContext(DashboardContext);
  return (
    <div
      className={"grid grid-cols-12 flex-col gap-3 bg-white  rounded-md p-5 "}
    >
      <div className={"col-span-7"}>
        <Calendar
          showNeighboringMonth={false}
          className={"border-none w-full"}
        />
      </div>
      <div
        className={"col-span-5 flex flex-col gap-5 h-[270px] overflow-y-scroll"}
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
