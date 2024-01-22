import React from "react";
import { Chart as ChartJS, Tooltip, Legend, ArcElement } from "chart.js";
import { Pie } from "react-chartjs-2";
ChartJS.register(Tooltip, Legend, ArcElement);

function AttendancePieComponent({
  title,
  attendanceData,
}: {
  title: string;
  attendanceData;
}) {
  const options: any = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom" as const,
      },
    },
  };
  const data = {
    labels: ["Present", "Absent", "Late"],
    datasets: [
      {
        label: "Today's Attendance",
        data: [
          attendanceData.present,
          attendanceData.absent,
          attendanceData.late,
        ],
        backgroundColor: ["#10D183", "#EB5D53", "#4583E7"],
      },
    ],
  };

  return (
    <div className={"flex flex-col gap-3 bg-white  rounded-md h-full p-5"}>
      <div className={"font-displaySemiBold text-[14px]"}>{title}</div>
      <div className={""}>
        <Pie options={options} data={data} />
      </div>
    </div>
  );
}

export default AttendancePieComponent;
