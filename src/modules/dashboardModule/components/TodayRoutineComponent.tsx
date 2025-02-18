import React, { useContext, useEffect, useMemo } from "react";
import { AppContext, OptionContext, RoutineContext } from "context";
import { IconTypeEnum } from "interfaces";
import { DaysOfWeek, getIconHelper } from "utils";
import { useAuthorizationHook, useOptionHook } from "hooks";
import moment from "moment";

function TodayRoutineComponent() {
  const {
    state: { activeYear },
  } = useContext(AppContext);
  const {
    optionObjects: { subjectOptionsObject },
  } = useContext(OptionContext);
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(RoutineContext);
  const { entity_id } = useAuthorizationHook();
  const RoutineIcon = getIconHelper(IconTypeEnum.ROUTINE);

  useEffect(() => {
    (async () => {
      if (!activeYear || !entity_id) return;
      await getListsHandler({
        year_id: activeYear,
        staff_id: entity_id,
      });
    })();
  }, [entity_id, activeYear]);
  const { getFormattedGradeLabelHandler } = useOptionHook();
  const upcomingRoutines = useMemo(() => {
    const todayRoutines = lists?.filter(
      (e) => e?.day == DaysOfWeek[moment().day()],
    );

    return todayRoutines?.filter((e) => {
      const startDate = moment(
        `${moment().format("YYYY-MM-DD")} ${e?.start_time}`,
      );
      return moment().isBefore(startDate); // shows upcoming only
    });
  }, [lists]);
  return (
    <div className={"flex flex-col gap-2 bg-white  rounded-md h-full p-3 "}>
      <div
        className={"flex items-center gap-2 font-displaySemiBold text-[16px]"}
      >
        <RoutineIcon />
        Today Routine
      </div>
      {isLoading ? (
        <div className={"text-center text-[14px]"}>Loading...</div>
      ) : upcomingRoutines?.length < 1 ? (
        <div
          className={
            "bg-blue-50 text-center text-blue-500 text-[14px] rounded-md py-2"
          }
        >
          No Routine
        </div>
      ) : (
        <div className={"flex flex-col w-full "}>
          <table className={"table border border-collapse"}>
            <tbody>
              <tr className={"border"}>
                {upcomingRoutines?.map((activity, key) => {
                  const startDate = moment(
                    `${moment().format("YYYY-MM-DD")} ${activity?.start_time}`,
                  );

                  const isStartingSoon = (() => {
                    return moment().diff(startDate, "minutes") < 10; //starts within 10 minutes
                  })();
                  const formattedDate = (() => {
                    return `Upcoming at ${moment(startDate).format("hh:mm A")}`;
                  })();
                  return (
                    <td className={"p-1 px-2 border"} key={key}>
                      {/*  Format: Grade Details: Subject/Activity - Time*/}
                      <div className={"flex items-center gap-2"}>
                        <span>
                          {getFormattedGradeLabelHandler({
                            showLabel: true,
                            grade_id: activity?.grade_id,
                            section_id: activity?.section_id,
                            level_id: activity?.level_id,
                            stream_id: activity?.stream_id,
                          })}
                          {" : "}
                        </span>
                        <span>
                          {activity?.label ||
                            subjectOptionsObject[activity?.subject_id]?.name}
                          {" - "}
                        </span>
                        <span className={"text-[14px] text-gray-500"}>
                          {isStartingSoon ? "Starting soon" : formattedDate}
                        </span>
                      </div>
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default TodayRoutineComponent;
