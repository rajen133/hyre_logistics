import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function AttendanceComponent({ title }: { title: string }) {
  const labels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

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
        label: "-% Present",
        data: [],
        borderColor: "#32D972",
        backgroundColor: "rgb(50,217,114,0.1)",
        fill: true,
      },
      {
        label: "-% Absent",
        data: [],
        borderColor: "#FF5959",
        backgroundColor: "rgba(255,89,89,0.1)",
        fill: true,
      },
    ],
  };
  return (
    <div className={"flex flex-col gap-3 bg-white  rounded-md h-full p-5"}>
      <div className={"font-displaySemiBold text-[18px]"}>{title}</div>
      <div className={""}>
        <Line
          options={{
            ...options,
          }}
          data={data}
        />
      </div>
    </div>
  );
}

export default AttendanceComponent;
