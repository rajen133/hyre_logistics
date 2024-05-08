import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  BarElement,
} from "chart.js";
import { Bar } from "react-chartjs-2";
ChartJS.register(CategoryScale, LinearScale, Tooltip, Legend, BarElement);

function AttendanceBarComponent({
  title,
  attendanceData,
}: {
  title: string;
  attendanceData: any;
}) {
  const labels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
  const options: any = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom" as const,
      },
    },
  };
  const data: any = {
    labels,
    datasets: [
      {
        label: "Present",
        data: attendanceData.present,
        backgroundColor: "#10D183",
      },
      {
        label: "Late",
        data: attendanceData.late,
        backgroundColor: "#4583E7",
      },
      {
        label: "Absent",
        data: attendanceData.absent,
        backgroundColor: "#EB5D53",
      },
    ],
  };

  return (
    <div className={"flex flex-col gap-3 bg-white  rounded-md h-full p-5"}>
      <div className={"font-displaySemiBold text-[14px]"}>{title}</div>
      <div className={""}>
        <Bar options={options} data={data} />
      </div>
    </div>
  );
}

export default AttendanceBarComponent;
