import React, { useContext, useEffect, useMemo, useState } from "react";
import { PageTemplate } from "templates";
import { AttendanceDataContext } from "../context";
import { FilterComponent } from "components";
import { OptionContext } from "context";
import Calendar from "react-ad-bs-calendar";
import {
  AttendanceInterface,
  AttendanceStatusEnum,
  DateTypeEum,
  LanguageTypeEnum,
} from "interfaces";
import moment from "moment/moment";
import { useAuthorizationHook, useOptionHook, usePageQueryHook } from "hooks";

import "react-ad-bs-calendar/dist/style.css";
import "react-calendar/dist/Calendar.css";
import { list } from "postcss";

function StudentAttendanceDetailsPage() {
  const {
    lists,
    isLoading,
    handlers: { getListHandler },
  } = useContext(AttendanceDataContext);
  const {
    optionObjects: { gradeOptionsObject, subjectOptionsObject },
  } = useContext(OptionContext);
  const [selectedGradeId, setGradeId] = useState("");
  const [selectedSubjectId, setSubjectId] = useState("");
  const onSubmitHandler = async (query: any) => {
    setGradeId(query?.grade_id);
    await getListHandler(query);
  };
  const { grade_id, year_id, section_id, stream_id, level_id } =
    usePageQueryHook();
  const { gradeSubjectOptions } = useOptionHook({
    fetchGradeSubject: true,
    grade_id,
    year_id,
    stream_id,
    level_id,
    section_id,
  });
  const { getCalendarConfiguration } = useAuthorizationHook();
  const { calendarLanguage, calendarMode, weedEnds } =
    getCalendarConfiguration();
  // check if grade has subject wise attendance
  const isSubjectWiseAttendance = useMemo(() => {
    return !!gradeOptionsObject?.[selectedGradeId]?.subject_wise_attendance;
  }, [selectedGradeId, gradeOptionsObject]);

  const attendanceListObject = useMemo(() => {
    const attendanceObj: Record<string, AttendanceInterface> = {};
    if (isSubjectWiseAttendance && !selectedSubjectId) return {};
    let filterLists = [...lists];
    // filter list if subject wise attendance
    if (isSubjectWiseAttendance) {
      filterLists = filterLists.filter(
        (e) => e?.subject_id == selectedSubjectId,
      );
    }
    filterLists?.forEach((e) => {
      const date = moment(e?.date).format("YYYY-MM-DD");
      attendanceObj[date] = e;
    });
    return attendanceObj;
  }, [lists, isSubjectWiseAttendance, selectedSubjectId]);

  const attendanceStats = useMemo(() => {
    if (isSubjectWiseAttendance && !selectedSubjectId) return {};
    let filterLists = [...lists];
    // filter list if subject wise attendance
    if (isSubjectWiseAttendance) {
      filterLists = filterLists.filter(
        (e) => e?.subject_id == selectedSubjectId,
      );
    }

    let totalAbsent = 0;
    let totalPresent = 0;
    let totalLate = 0;
    filterLists?.forEach((e) => {
      if (e?.status === AttendanceStatusEnum.LATE) {
        totalLate += 1;
      }
      if (e?.status === AttendanceStatusEnum.PRESENT) {
        totalPresent += 1;
      }
      if (e?.status === AttendanceStatusEnum.ABSENT) {
        totalAbsent += 1;
      }
    });
    let attendancePercentage = (() => {
      let total = totalAbsent + totalPresent + totalLate;
      return !total
        ? 0.0
        : (((totalPresent + totalAbsent) / total) * 100).toFixed(2) || 0.0;
    })();
    return {
      attendancePercentage,
      totalAbsent,
      totalPresent,
      totalLate,
    };
  }, [lists, isSubjectWiseAttendance, selectedSubjectId]);

  // show attendance details: if not subject wise or if (subject_wise && have selected subject)
  const showAttendanceDetails =
    !isSubjectWiseAttendance || (isSubjectWiseAttendance && selectedSubjectId);

  // Fetch Attendance
  useEffect(() => {
    (async () => {
      await onSubmitHandler({
        year_id,
        grade_id,
        section_id,
        stream_id,
        level_id,
      });
    })();
  }, [year_id, grade_id, section_id, stream_id, level_id]);
  return (
    <PageTemplate title={"Attendance"}>
      {isLoading ? (
        <div className={"text-center text-gray-500 text-[14px]"}>
          Loading...
        </div>
      ) : !lists?.length ? (
        <div className={"text-center text-gray-500 text-[14px]"}>No data</div>
      ) : (
        <div
          className={`grid ${
            isSubjectWiseAttendance ? "grid-cols-[250px_auto]" : " grid-cols-1"
          } gap-5`}
        >
          {isSubjectWiseAttendance && (
            <div className={"flex flex-col gap-4 border-r"}>
              <span className={"font-displaySemiBold"}>Subjects</span>
              <div className={"flex flex-col "}>
                {gradeSubjectOptions?.map((e, key) => {
                  const isSelected = e?.subject_id === selectedSubjectId;
                  return (
                    <div
                      className={`py-2 border-b px-2 cursor-pointer hover:bg-blue-200 ${
                        isSelected ? "bg-blue-200" : ""
                      }`}
                      onClick={() => setSubjectId(e?.subject_id)}
                    >
                      {subjectOptionsObject?.[e?.subject_id]?.name}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {showAttendanceDetails && (
            <div className={"flex flex-col gap-5"}>
              <div
                className={
                  "flex items-center justify-between shadow-sm border rounded-md p-5 bg-white"
                }
              >
                <div className={"flex flex-col gap-1"}>
                  <span className={"text-[12px] text-gray-500"}>
                    Attendance
                  </span>
                  <b className={"text-[14px] text-black font-displaySemiBold"}>
                    {attendanceStats?.attendancePercentage}%
                  </b>
                </div>
                <div className={"flex items-center gap-10"}>
                  <div className={"flex flex-col gap-1"}>
                    <span className={"text-[12px] text-gray-500"}>Present</span>
                    <div className={"flex items-center"}>
                      <b
                        className={
                          "text-[14px] text-black font-displaySemiBold"
                        }
                      >
                        {attendanceStats?.totalPresent}
                      </b>
                      <div
                        title={"Present"}
                        className={
                          "bg-green-500 text-white font-displaySemiBold rounded-full w-5 h-5 flex items-center justify-center text-[11px] ml-2 "
                        }
                      >
                        P
                      </div>
                    </div>
                  </div>
                  <div className={"flex flex-col  gap-1"}>
                    <span className={"text-[12px] text-gray-500"}>Late</span>
                    <div className={"flex items-center"}>
                      <b
                        className={
                          "text-[14px] text-black font-displaySemiBold"
                        }
                      >
                        {attendanceStats?.totalLate}
                      </b>
                      <div
                        className={
                          "bg-yellow-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-[11px] ml-2 "
                        }
                      >
                        L
                      </div>
                    </div>
                  </div>
                  <div className={"flex flex-col gap-1"}>
                    <span className={"text-[12px] text-gray-500"}>Absent</span>
                    <div className={"flex items-center"}>
                      <b
                        className={
                          "text-[14px] text-black font-displaySemiBold"
                        }
                      >
                        {attendanceStats?.totalAbsent}
                      </b>
                      <div
                        title={"Absent"}
                        className={
                          "bg-red-500 font-displaySemiBold text-white rounded-full w-5 h-5 flex items-center justify-center text-[11px] ml-2 "
                        }
                      >
                        A
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <Calendar
                tileContent={(date_ad) => {
                  const date = moment(date_ad).format("YYYY-MM-DD");
                  if (moment(new Date()).isBefore(date)) {
                    return;
                  }
                  const day = new Date(date).getDay();
                  // if weekend don't show label
                  if (weedEnds?.some((e) => e == day)) {
                    return;
                  }
                  const status = attendanceListObject?.[date]?.status;
                  if (!date_ad) return;
                  if (!attendanceListObject?.[date]) {
                    return (
                      <div
                        title={"Not available"}
                        className={
                          "bg-gray-200 text-gray-500 font-displaySemiBold rounded-full w-5 h-5 flex items-center justify-center text-[11px] ml-2 "
                        }
                      >
                        N
                      </div>
                    );
                  } else if (status === AttendanceStatusEnum.PRESENT) {
                    return (
                      <div
                        title={"Present"}
                        className={
                          "bg-green-500 text-white font-displaySemiBold rounded-full w-5 h-5 flex items-center justify-center text-[11px] ml-2 "
                        }
                      >
                        P
                      </div>
                    );
                  } else if (status === AttendanceStatusEnum.ABSENT) {
                    return (
                      <div
                        title={"Absent"}
                        className={
                          "bg-red-500 font-displaySemiBold text-white rounded-full w-5 h-5 flex items-center justify-center text-[11px] ml-2 "
                        }
                      >
                        A
                      </div>
                    );
                  } else if (status === AttendanceStatusEnum.LATE) {
                    return (
                      <div
                        className={
                          "bg-yellow-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-[11px] ml-2 "
                        }
                      >
                        L
                      </div>
                    );
                  }
                }}
                language={
                  calendarLanguage === LanguageTypeEnum.NEPALI ? "NP" : "EN"
                }
                mode={calendarMode == DateTypeEum.NEPALI ? "BS" : "AD"}
                weekends={weedEnds}
              />
            </div>
          )}
        </div>
      )}
    </PageTemplate>
  );
}

export default StudentAttendanceDetailsPage;
