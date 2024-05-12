import React, { useContext } from "react";
import { Chart as ChartJS, Tooltip, Legend, ArcElement } from "chart.js";
import { Pie } from "react-chartjs-2";
import { DashboardContext, OptionContext } from "context";
ChartJS.register(Tooltip, Legend, ArcElement);

function AttendancePieComponent({ title }: { title: string }) {
  const { attendance } = useContext(DashboardContext);
  const todayAttendance = attendance?.studentTodayAttendance;
  const {
    optionObjects: {
      gradeOptionsObject,
      gradeLevelOptionsObject,
      streamOptionsObject,
    },
  } = useContext(OptionContext);
  const PRESENT = "Present";
  const LATE = "Late";
  const ABSENT = "Absent";
  const formatDataHandler = (
    details: {
      grade_id: string;
      stream_id: string;
      level_id: string;
      total: number;
    }[],
  ) => {
    let data: {
      [key: string]: {
        name: string;
        type: "grade" | "level" | "stream";
        grades?: string[];
        streams?: {
          [stream_id: string]: {
            name: string;
            grades: string[];
          };
        };
      };
    } = {};

    details?.forEach((grade) => {
      if (grade?.level_id && grade?.stream_id) {
        if (data[grade?.level_id]) {
          if (data[grade?.level_id].streams[grade?.stream_id]) {
            data[grade?.level_id].streams[grade?.stream_id].grades.push(
              `${grade?.grade_id} : ${grade?.total}`,
            );
          } else {
            data[grade?.level_id].streams[grade?.stream_id] = {
              name: `   ${streamOptionsObject[grade?.stream_id]?.name}`,
              grades: [
                `     ${gradeOptionsObject[grade?.grade_id]
                  ?.name}: ${grade?.total}`,
              ],
            };
          }
        } else {
          data[grade?.level_id] = {
            name: gradeLevelOptionsObject[grade?.level_id]?.name,
            type: "level",
            streams: {
              [grade?.stream_id]: {
                name: `   ${streamOptionsObject[grade?.stream_id]?.name}`,
                grades: [
                  `     ${gradeOptionsObject[grade?.grade_id]
                    ?.name} : ${grade?.total}`,
                ],
              },
            },
          };
        }
      } else if (grade?.stream_id) {
        if (data[grade?.stream_id]) {
          data[grade?.stream_id].grades.push(
            `     ${gradeOptionsObject[grade?.grade_id]
              ?.name}: ${grade?.total}`,
          );
        } else {
          data[grade?.stream_id] = {
            name: `   ${streamOptionsObject[grade?.stream_id]?.name}`,
            type: "stream",
            grades: [
              `     ${gradeOptionsObject[grade?.grade_id]
                ?.name} : ${grade?.total}`,
            ],
          };
        }
      } else if (grade?.level_id) {
        if (data[grade?.level_id]) {
          data[grade?.level_id].grades.push(
            `     ${gradeOptionsObject[grade?.grade_id]
              ?.name}: ${grade?.total}`,
          );
        } else {
          data[grade?.level_id] = {
            name: gradeLevelOptionsObject[grade?.level_id]?.name,
            type: "level",
            grades: [
              `     ${gradeOptionsObject[grade?.grade_id]
                ?.name} : ${grade?.total}`,
            ],
          };
        }
      } else {
        data[grade?.grade_id] = {
          name: `     ${gradeOptionsObject[grade?.grade_id]
            ?.name} : ${grade?.total}`,
          type: "grade",
        };
      }
    });

    return data;
  };

  const options: any = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom" as const,
      },
    },
  };
  const data: any = {
    labels: [PRESENT, LATE, ABSENT],
    datasets: [
      {
        label: "Today's Attendance",
        data: [
          todayAttendance.present,
          todayAttendance.late,
          todayAttendance.absent,
        ],
        backgroundColor: ["#10D183", "#4583E7", "#EB5D53"],
      },
    ],
  };

  return (
    <div className={"flex flex-col gap-3 bg-white  rounded-md h-full p-5"}>
      <div className={"font-displaySemiBold text-[14px]"}>{title}</div>
      <div className={""}>
        <Pie
          options={{
            ...options,
            plugins: {
              tooltip: {
                callbacks: {
                  afterBody(tooltipItems) {
                    const type = tooltipItems?.[0]?.label;
                    let selectedAttendance = (() => {
                      switch (type) {
                        case LATE:
                          return todayAttendance?.lateDetails;
                        case PRESENT:
                          return todayAttendance?.presentDetails;
                        case ABSENT:
                          return todayAttendance?.absentDetails;
                        default:
                          return [];
                      }
                    })();

                    let value = ["Attendance Summary"];
                    let data = formatDataHandler(selectedAttendance);
                    Object.keys(data).forEach((dataKey) => {
                      let currentValue = data[dataKey];

                      if (currentValue?.type === "level") {
                        value.push(currentValue?.name);
                        if (currentValue?.grades?.length > 0) {
                          value.push(...currentValue?.grades);
                        }
                        if (Object?.keys(currentValue?.streams)?.length > 0) {
                          Object?.keys(currentValue?.streams)?.forEach(
                            (streamKey) => {
                              let currentStreamValue =
                                currentValue?.streams[streamKey];
                              value.push(currentStreamValue?.name);
                              value.push(...currentStreamValue?.grades);
                            },
                          );
                        }
                      } else if (currentValue?.type === "stream") {
                        value.push(currentValue?.name);
                        value.push(...currentValue?.grades);
                      } else if (currentValue?.type === "grade") {
                        value.push(currentValue?.name);
                      }
                    });

                    return value;
                  },
                },
              },
            },
          }}
          data={data}
        />
      </div>
    </div>
  );
}

export default AttendancePieComponent;
