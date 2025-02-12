import React, { useContext, useEffect } from "react";
import { FieldArray, useFormikContext } from "formik";
import {
  RoutineActivityInterface,
  RoutineActivityTypeEnum,
  RoutineFormInterface,
} from "../interfaces";
import { AppContext, OptionContext, RoutineContext } from "context";
import { GradeRoutineInterface, IconTypeEnum, YearTypeEnum } from "interfaces";
import { mapRoutinesToRoutineForm, RoutineFormikValue } from "../helpers";
import { useOptionHook } from "hooks";
import { GradeGroupForm } from "contents";
import {
  MyButton,
  MySelectField,
  MyTextField,
  TableComponent,
} from "components";
import {
  decodeGradeSubjectOptionsHandler,
  decodeStaffOptionsHandler,
  getWeekDayOptionHandler,
} from "utils";

function EditRoutineForm() {
  const { values, setFieldValue, errors } =
    useFormikContext<Partial<RoutineFormInterface>>();
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const {
    handlers: { getListsHandler },
  } = useContext(RoutineContext);
  const {
    options: { staffOptions },
    optionObjects: { subjectOptionsObject, staffOptionsObject },
  } = useContext(OptionContext);

  const { canSelectGradeRelated, gradeSubjectOptions, gradeTeachingList } =
    useOptionHook({
      ...values,
      fetchGradeSubject: true,
      fetchGradeTeachingDetails: true,
    });

  // Check status for if routine should show or not.
  const canSetRoutine = values?.year_id && canSelectGradeRelated(true);

  useEffect(() => {
    (async () => {
      // if grade related values are not selected don't fetch routine data
      if (!canSetRoutine) {
        await setFieldValue("data", []); // Empty the data
        return;
      }
      //   Fetch and populate the form with existing routine data.
      setLoadingState(true); // start loading the state
      // Fetch routine data based on current form value
      const lists: GradeRoutineInterface[] = await getListsHandler({
        grade_id: values?.grade_id,
        year_id: values?.year_id,
        section_id: values?.section_id,
      });

      // if routine are found, map them to form structure and update the form structure
      if (lists?.length > 0) {
        const newValues = mapRoutinesToRoutineForm(lists, {
          section_id: values?.section_id,
          grade_id: values?.grade_id,
          year_id: values?.grade_id,
        });
        await setFieldValue("data", newValues.data); // Populate 'data' field
      } else {
        await setFieldValue("data", []); // Empty the data
      }

      setLoadingState(false); //Ending loading state
    })();
  }, [values?.grade_id, values?.year_id, values?.section_id]);
  return (
    <div className={"flex flex-col gap-10"}>
      {/*  year, grade, section*/}
      <div className={"grid grid-cols-4 gap-5 items-start"}>
        <GradeGroupForm showLabel yearType={YearTypeEnum.ACADEMIC} />
      </div>

      {/*Show input to set routine for grade*/}
      {canSetRoutine && (
        <FieldArray
          name={"data"}
          render={({ push: pushDay, remove: removeDay, insert: insertDay }) => {
            return (
              <div className={"flex flex-col gap-8"}>
                {values?.data?.map((day, dKey) => {
                  const remainingDays = (() => {
                    let day = getWeekDayOptionHandler({
                      selectWeekDay: true,
                    });

                    values?.data?.forEach((e, key) => {
                      if (dKey !== key) {
                        day = day.filter((_e) => _e.value !== e?.day);
                      }
                    });
                    return day;
                  })(); // get remaining days to select day.
                  return (
                    <div className={"flex flex-col gap-5"}>
                      <div className={"flex items-end justify-between"}>
                        <div>
                          <MySelectField
                            label={"Day"}
                            isRequired
                            name={`data.${dKey}.day`}
                            option={{
                              selectOptions: remainingDays,
                            }}
                          />
                        </div>
                        <div className={"flex items-center gap-2"}>
                          <MyButton
                            iconType={IconTypeEnum.DELETE}
                            name={"Remove"}
                            isOutline
                            onClick={() => removeDay(dKey)}
                            colorType={"danger"}
                          />
                          <MyButton
                            iconType={IconTypeEnum.DUPLICATE}
                            name={"Duplicate"}
                            onClick={() =>
                              insertDay(dKey + 1, {
                                ...day,
                                day: "",
                              })
                            }
                            isOutline
                          />
                        </div>
                      </div>

                      <div>
                        <FieldArray
                          name={`data.${dKey}.activities`}
                          render={({
                            insert: insertActivity,
                            remove: removeActivity,
                          }) => {
                            return (
                              <div>
                                <TableComponent
                                  column={[
                                    {
                                      title: "SN.",
                                      render(renderData, key) {
                                        return <div>{key + 1}</div>;
                                      },
                                    },
                                    {
                                      title: "Type",
                                      render(
                                        renderData: RoutineActivityInterface,
                                        key,
                                      ) {
                                        return (
                                          <div>
                                            <MySelectField
                                              name={`data.${dKey}.activities.${key}.type`}
                                              option={{
                                                selectOptions: [
                                                  {
                                                    label: "Activity",
                                                    value:
                                                      RoutineActivityTypeEnum.ACTIVITY,
                                                  },
                                                  {
                                                    label: "Subject",
                                                    value:
                                                      RoutineActivityTypeEnum.SUBJECT,
                                                  },
                                                ],
                                              }}
                                            />
                                          </div>
                                        );
                                      },
                                    },
                                    {
                                      title: "Activity / Subject",
                                      render(
                                        renderData: RoutineActivityInterface,
                                        key,
                                      ) {
                                        return (
                                          <div>
                                            {renderData?.type ===
                                            RoutineActivityTypeEnum.ACTIVITY ? (
                                              <MyTextField
                                                placeholder={"eg: Break"}
                                                name={`data.${dKey}.activities.${key}.label`}
                                              />
                                            ) : (
                                              <MySelectField
                                                name={`data.${dKey}.activities.${key}.subject_id`}
                                                option={{
                                                  async callbackHandler(
                                                    value: string,
                                                  ) {
                                                    const teachingDetails =
                                                      gradeTeachingList?.find(
                                                        (e) =>
                                                          e?.subject_id ==
                                                          value,
                                                      );
                                                    await setFieldValue(
                                                      `data.${dKey}.activities.${key}.assigned_to`,
                                                      teachingDetails?.staff_id,
                                                    );
                                                  },
                                                  selectOptions:
                                                    decodeGradeSubjectOptionsHandler(
                                                      gradeSubjectOptions,
                                                      subjectOptionsObject,
                                                    ),
                                                  defaultLabel:
                                                    "Select subject",
                                                }}
                                              />
                                            )}
                                          </div>
                                        );
                                      },
                                    },
                                    {
                                      title: "Start Time",
                                      render(
                                        renderData: RoutineActivityInterface,
                                        key,
                                      ) {
                                        return (
                                          <div>
                                            <MyTextField
                                              type={"time"}
                                              name={`data.${dKey}.activities.${key}.start_time`}
                                            />
                                          </div>
                                        );
                                      },
                                    },
                                    {
                                      title: "End Time",
                                      render(
                                        renderData: RoutineActivityInterface,
                                        key,
                                      ) {
                                        return (
                                          <div>
                                            <MyTextField
                                              type={"time"}
                                              name={`data.${dKey}.activities.${key}.end_time`}
                                            />
                                          </div>
                                        );
                                      },
                                    },
                                    {
                                      title: "Assign to",
                                      render(
                                        renderData: RoutineActivityInterface,
                                        key,
                                      ) {
                                        // assigned subject
                                        let staff = [...staffOptions];
                                        if (
                                          renderData?.type ===
                                          RoutineActivityTypeEnum.SUBJECT
                                        ) {
                                          staff = gradeTeachingList
                                            ?.filter(
                                              (e) =>
                                                e?.subject_id ==
                                                renderData?.subject_id,
                                            )
                                            ?.map((e) => {
                                              return {
                                                id: e?.staff_id,
                                                ...staffOptionsObject?.[
                                                  e?.staff_id
                                                ],
                                              };
                                            });
                                        }
                                        return (
                                          <div>
                                            <MySelectField
                                              name={`data.${dKey}.activities.${key}.assigned_to`}
                                              option={{
                                                selectOptions:
                                                  decodeStaffOptionsHandler(
                                                    staff,
                                                  ),
                                              }}
                                            />
                                          </div>
                                        );
                                      },
                                    },
                                    {
                                      title: "",
                                      render(
                                        renderData: RoutineActivityInterface,
                                        key,
                                      ) {
                                        return (
                                          <div
                                            className={
                                              "flex items-center gap-2"
                                            }
                                          >
                                            <MyButton
                                              isOutline
                                              iconType={IconTypeEnum.ADD}
                                              onClick={() =>
                                                insertActivity(
                                                  key + 1,
                                                  RoutineFormikValue.activityRowValue,
                                                )
                                              }
                                            />
                                            {!!key && (
                                              <MyButton
                                                colorType={"danger"}
                                                isOutline
                                                iconType={IconTypeEnum.DELETE}
                                                onClick={() =>
                                                  removeActivity(key)
                                                }
                                              />
                                            )}
                                          </div>
                                        );
                                      },
                                    },
                                  ]}
                                  dataSource={day.activities}
                                />
                              </div>
                            );
                          }}
                        />
                      </div>
                    </div>
                  );
                })}

                <div>
                  <MyButton
                    iconType={IconTypeEnum.ADD}
                    isOutline
                    type={"button"}
                    name={"Add Day"}
                    onClick={() => {
                      pushDay({
                        day: "",
                        activities: [RoutineFormikValue.activityRowValue],
                      });
                    }}
                  />
                </div>
              </div>
            );
          }}
        />
      )}
    </div>
  );
}

export default EditRoutineForm;
