import React, { useContext, useEffect, useMemo } from "react";
import { AppContext, OptionContext, RoutineContext } from "context";
import { IconTypeEnum } from "interfaces";
import { DaysOfWeek, getIconHelper } from "utils";
import { useAuthorizationHook } from "hooks";
import moment from "moment";

function TodayRoutineComponent() {
  const {
    state: { activeYear },
  } = useContext(AppContext);
  const {
    optionObjects: {
      subjectOptionsObject,
      gradeOptionsObject,
      sectionOptionsObject,
    },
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
  const todayRoutine = useMemo(() => {
    return lists?.filter((e) => e?.day == DaysOfWeek[moment().day()]);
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
      ) : todayRoutine?.length < 1 ? (
        <div
          className={
            "bg-blue-50 text-center text-blue-500 text-[14px] rounded-md py-2"
          }
        >
          No Routine
        </div>
      ) : (
        <div className={"flex flex-col w-full text-[14px]"}>
          <table className={"table border border-collapse"}>
            <tbody>
              <tr className={"border"}>
                {/*<td className={"bg-gray-100 p-1 px-2 border w-[70px]"}>Time</td>*/}
                {todayRoutine?.map((activity, key) => {
                  return (
                    <td className={"p-1 px-2 border"}>
                      <div className={"flex items-center gap-2"}>
                        <div>
                          {moment(
                            `${moment().format(
                              "YYYY-MM-DD",
                            )} ${activity?.start_time}`,
                          ).format("hh:mm A")}{" "}
                          -{" "}
                          {moment(
                            `${moment().format(
                              "YYYY-MM-DD",
                            )} ${activity?.end_time}`,
                          ).format("hh:mm A")}
                        </div>
                        <div>
                          {activity?.label ||
                            subjectOptionsObject[activity?.subject_id]?.name}
                        </div>
                        <div className={"flex items-center gap-1"}>
                          <span>
                            {gradeOptionsObject?.[activity?.grade_id]?.name}
                          </span>
                          {sectionOptionsObject?.[activity?.section_id]
                            ?.name && (
                            <span>
                              ,
                              {
                                sectionOptionsObject?.[activity?.section_id]
                                  ?.name
                              }
                            </span>
                          )}
                        </div>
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
