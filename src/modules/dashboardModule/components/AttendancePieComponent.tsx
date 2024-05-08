import React from "react";
import { Chart as ChartJS, Tooltip, Legend, ArcElement } from "chart.js";
import { Pie } from "react-chartjs-2";
ChartJS.register(Tooltip, Legend, ArcElement);

function AttendancePieComponent({
  title,
  attendanceData,
}: {
  title: string;
  attendanceData: any;
}) {
  const options: any = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom" as const,
      },
    },
  };
  const data: any = {
    labels: ["Present", "Late", "Absent"],
    datasets: [
      {
        label: "Today's Attendance",
        data: [
          attendanceData.present,
          attendanceData.late,
          attendanceData.absent,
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
                    return ["Grade Attendance"];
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
