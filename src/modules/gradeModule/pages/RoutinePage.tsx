import React, { useContext, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import moment from "moment";

import { PageTemplate } from "templates";
import { AuthWrapper, FilterComponent, MyButton } from "components";
import { BusinessPermissionEnum, IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";

import { OptionContext } from "context";
import { capitalizeAfterSpace, getFullNameHandler } from "utils";

import { RoutineActivityTypeEnum } from "../interfaces";
import { RoutineContext } from "../context";
import { mapRoutinesToRoutineForm } from "../helpers";

function RoutinePage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(RoutineContext);
  const {
    optionObjects: { staffOptionsObject, subjectOptionsObject },
  } = useContext(OptionContext);
  const formattedData = useMemo(() => {
    return mapRoutinesToRoutineForm(lists);
  }, [lists]);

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
  return (
    <PageTemplate title={"Routine"}>
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          inputFields={{
            haveYearFilter: true,
            haveGradeGroupFilter: true,
          }}
          submitValidation={{
            isYearRequired: true,
            isGradeRequired: true,
          }}
          configuration={{
            showInLineFilterButton: true,
            hideSubmitValuesInQuery: true,
            doSubmitOnChange: true,
            onSubmitHandler(query?: any): any {
              if (!(query?.year_id && query?.grade_id)) return;
              getListsHandler({
                year_id: query?.year_id,
                grade_id: query?.grade_id,
                section_id: query?.section_id,
              });
            },
            inputNumberColumns: 4,
            filterRightChildren: (
              <div className={"flex justify-end gap-2"}>
                <AuthWrapper
                  hideChild
                  business_permission={
                    BusinessPermissionEnum.GRADE_ASSIGN_SUBJECT // TODO: update business permission
                  }
                >
                  <MyButton
                    isOutline
                    iconType={IconTypeEnum.CONFIGURATION}
                    size={"sm"}
                    name={"Configure Routine"}
                    onClick={() => navigate(PageLinks.routine.edit)}
                  />
                </AuthWrapper>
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
                  return (
                    <>
                      <tr className={"bg-gray-100"}>
                        <td
                          className={
                            "border border-black font-displaySemiBold p-2"
                          }
                        >
                          Day/Time
                        </td>
                        {new Array(maxColumn).fill(" ").map((_, index) => {
                          const activity = e?.activities?.[index];
                          if (!activity)
                            return <td className={"border border-black"}></td>;
                          return (
                            <td
                              className={
                                "border border-black font-displaySemiBold p-2"
                              }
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
                      <tr>
                        <td className={"border border-black p-2"}>
                          {capitalizeAfterSpace(e?.day)}
                        </td>
                        {new Array(maxColumn).fill(" ").map((_, index) => {
                          const activity = e?.activities[index];
                          return (
                            <td className={"border border-black p-2"}>
                              <div className={"flex flex-col"}>
                                <span className={"font-displaySemiBold"}>
                                  {activity?.type ==
                                  RoutineActivityTypeEnum.ACTIVITY
                                    ? activity?.label
                                    : subjectOptionsObject[activity?.subject_id]
                                        ?.name}
                                </span>
                                {activity?.assigned_to && (
                                  <span>
                                    {getFullNameHandler(
                                      staffOptionsObject?.[
                                        activity?.assigned_to
                                      ],
                                    )}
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
