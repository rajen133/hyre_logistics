import React, { useContext, useMemo } from "react";
import Calendar from "react-ad-bs-calendar";
import "react-ad-bs-calendar/dist/style.css";
import "react-calendar/dist/Calendar.css";
import "./styles.css";
import { AppContext, DashboardContext } from "context";
import {
  DateTypeEum,
  EventInterface,
  EventTypeEnum,
  LanguageTypeEnum,
  WeekEnum,
} from "interfaces";
import moment from "moment";
import { DateController } from "services";

function CalendarComponent() {
  const {
    events,
    handlers: { getEventHandler },
  } = useContext(DashboardContext);
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const weedEnds =
    profileDetails?.preference?.weekend?.length > 0
      ? profileDetails?.preference?.weekend
      : [WeekEnum.SAT];
  const calendarLanguage = profileDetails?.preference?.default_language;
  const calendarMode = profileDetails?.preference?.default_datepicker;
  const eventLists: EventInterface[] = useMemo(() => {
    return [].concat(...Object.values(events));
  }, [events]);
  const SystemDateObject = new DateController(calendarMode, calendarLanguage);
  return (
    <div
      className={"grid grid-cols-12 flex-col gap-3 bg-white  rounded-md p-5 "}
    >
      <div className={"col-span-7"}>
        <Calendar
          language={calendarLanguage === LanguageTypeEnum.NEPALI ? "NP" : "EN"}
          mode={calendarMode == DateTypeEum.NEPALI ? "BS" : "AD"}
          events={eventLists?.map((e) => {
            return {
              title: e?.title,
              date: e?.date,
              type:
                e?.event_type === EventTypeEnum.HOLIDAY ? "holiday" : "event",
            };
          })}
          onChangeMonth={(date_ad, start_date_ad, end_date_ad) => {
            let from =
              start_date_ad && moment(start_date_ad).format("YYYY-MM-DD");
            let to = start_date_ad && moment(end_date_ad).format("YYYY-MM-DD");
            getEventHandler({ from, to });
          }}
          onChangeYear={(date_ad, start_date_ad, end_date_ad) => {
            let from =
              start_date_ad && moment(start_date_ad).format("YYYY-MM-DD");
            let to = start_date_ad && moment(end_date_ad).format("YYYY-MM-DD");
            getEventHandler({ from, to });
          }}
          weekends={weedEnds}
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
          const eventDate = new Date(e);

          // const dateString =
          //   calendarMode === DateTypeEum.NEPALI
          //     ? NepaliDate.fromAD(eventDate).format(
          //         "DD MMMM YYYY",
          //         calendarLanguage
          //       )
          //     : e;
          const dateString = SystemDateObject.systemFormatDate(e);

          return (
            <div className={"flex flex-col gap-2"} key={key}>
              <span className={"text-gray-500 text-[12px]"}>{dateString} </span>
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
