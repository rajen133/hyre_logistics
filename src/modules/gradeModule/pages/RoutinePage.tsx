import React, { useContext, useMemo } from "react";
import moment from "moment";

import { PageTemplate } from "templates";
import { FilterComponent, MyButton } from "components";

import { OptionContext, RoutineContext } from "context";
import { capitalizeAfterSpace, getFullNameHandler } from "utils";

import { RoutineActivityTypeEnum } from "../interfaces";
import { mapRoutinesToRoutineForm } from "../helpers";
import { useAuthorizationHook, useOptionHook } from "hooks";
import { BusinessPermissionEnum, IconTypeEnum } from "interfaces";
import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";

function RoutinePage({
  viewMode,
}: {
  viewMode: "staff" | "grade" | "own_assigned";
}) {
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(RoutineContext);
  const { entity_id } = useAuthorizationHook();
  const { checkHaveAccess } = useAuthorizationHook();
  const haveManageRoutineAccess = checkHaveAccess([
    BusinessPermissionEnum.CLASS_ROUTINE_UPDATE,
  ]);
  const {
    optionObjects: {
      staffOptionsObject,
      subjectOptionsObject,
      usersOptionsObject,
    },
  } = useContext(OptionContext);
  const navigate = useNavigate();
  const formattedData = useMemo(() => {
    return mapRoutinesToRoutineForm(lists);
  }, [lists]);
  const { getFormattedGradeLabelHandler } = useOptionHook();

  // Determine number of column in table
  const maxColumn = useMemo(() => {
    return (
      Math.max(
        ...(formattedData?.data?.map((e) => {
          return e?.activities?.length || 0;
        }) || []),
      ) || 0
    );
  }, [lists]);

  const Title = (() => {
    switch (viewMode) {
      case "staff":
        return "Staff Routines";
      case "grade":
        return "Grade Routines";
      case "own_assigned":
        return "My Routines";
      default:
        return "Routine";
    }
  })();
  const isStaffMode = viewMode === "staff";
  const isGradeMode = viewMode === "grade";
  const isOwnAssignedMode = viewMode === "own_assigned";

  return (
    <PageTemplate
      title={Title}
      breadcrumb={[
        {
          name: "Routine",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          inputFields={{
            haveYearFilter: true,
            haveGradeGroupFilter: isGradeMode,
            haveStaffFilter: isStaffMode,
          }}
          submitValidation={{
            isYearRequired: true,
            isGradeRequired: isGradeMode,
            isStaffRequired: isStaffMode,
          }}
          configuration={{
            showInLineFilterButton: true,
            hideSubmitValuesInQuery: true,
            doSubmitOnChange: true,
            onSubmitHandler(query?: any): any {
              if (!query?.year_id) return;
              if (isStaffMode && !query?.staff_id) return;
              if (isGradeMode && !query?.grade_id) return;

              getListsHandler({
                year_id: query?.year_id,
                grade_id: query?.grade_id,
                section_id: query?.section_id,
                assigned_to: query?.staff_id,
                ...(isOwnAssignedMode ? { staff_id: entity_id } : {}),
              });
            },
            inputNumberColumns: 4,
            filterRightChildren: haveManageRoutineAccess && isGradeMode && (
              <div>
                <MyButton
                  size={"sm"}
                  colorType={"dark_blue"}
                  name={"Add"}
                  onClick={() => navigate(PageLinks.routine.edit)}
                  iconType={IconTypeEnum.ADD}
                />
              </div>
            ),
          }}
        />
        {isLoading ? (
          <div className={"text-center text-[14px] text-gray-500"}>
            Loading...
          </div>
        ) : lists?.length < 1 ? (
          <div className={"text-center text-[14px] text-gray-500"}>No data</div>
        ) : (
          <div>
            <table
              className={
                "table border border-black border-collapse w-full text-[0.75rem]"
              }
            >
              <tbody>
                {formattedData?.data?.map((e, key) => {
                  const isFirstRow = key == 0;
                  return (
                    <>
                      <tr key={`r1-${key}`} className={"bg-gray-100"}>
                        {isFirstRow && (
                          <td
                            className={`border border-black p-2 font-displaySemiBold`}
                          >
                            Day/Time
                          </td>
                        )}
                        {!isFirstRow && (
                          <td
                            rowSpan={isFirstRow ? 1 : 2}
                            className={`border bg-white border-black p-2`}
                          >
                            {capitalizeAfterSpace(e?.day)}
                          </td>
                        )}
                        {new Array(maxColumn).fill(" ").map((_, index) => {
                          const activity = e?.activities?.[index];
                          if (!activity)
                            return (
                              <td
                                key={`ch-${index}`}
                                className={"bg-white"}
                              ></td>
                            );
                          return (
                            <td
                              key={`ch-${index}`}
                              className={`border border-black font-displaySemiBold p-2 `}
                            >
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
                            </td>
                          );
                        })}
                      </tr>
                      <tr key={`r2-${key}`}>
                        {isFirstRow && (
                          <td
                            rowSpan={isFirstRow ? 1 : 2}
                            className={`border bg-white border-black p-2`}
                          >
                            {capitalizeAfterSpace(e?.day)}
                          </td>
                        )}
                        {new Array(maxColumn).fill(" ").map((_, index) => {
                          const activity = e?.activities[index];
                          if (!activity) return;
                          return (
                            <td
                              key={index}
                              className={"border border-black p-2"}
                            >
                              <div className={"flex flex-col"}>
                                <span className={"font-displaySemiBold"}>
                                  {activity?.type ==
                                  RoutineActivityTypeEnum.ACTIVITY
                                    ? activity?.label
                                    : subjectOptionsObject[activity?.subject_id]
                                        ?.name}
                                </span>
                                {isGradeMode && activity?.assigned_to && (
                                  <span>
                                    {getFullNameHandler(
                                      usersOptionsObject?.[
                                        activity?.assigned_to
                                      ]?.name
                                        ? {
                                            first_name:
                                              usersOptionsObject?.[
                                                activity?.assigned_to
                                              ]?.name,
                                          }
                                        : staffOptionsObject?.[
                                            activity?.assigned_to
                                          ],
                                    )}
                                  </span>
                                )}
                                {(isOwnAssignedMode || isStaffMode) && (
                                  <span>
                                    {getFormattedGradeLabelHandler({
                                      showLabel: true,
                                      grade_id: activity?.grade_id,
                                      section_id: activity?.section_id,
                                      level_id: activity?.level_id,
                                      stream_id: activity?.stream_id,
                                    })}
                                  </span>
                                )}
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    </>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </PageTemplate>
  );
}

export default RoutinePage;
