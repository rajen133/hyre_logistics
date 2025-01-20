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
);

export default function AcademicHistoryGraphTab() {
  const labels = ["2018", "2019", "2020", "2021", "2022", "2023"];

  return (
    <div>
      <Line
        style={{
          height: "300px",
          width: "300px",
        }}
        options={{
          responsive: true,
          interaction: {
            mode: "index" as const,
            intersect: true,
          },
          plugins: {
            title: {
              display: true,
              text: "Student academic histories",
            },
          },
          scales: {
            y: {
              type: "linear" as const,
              display: true,
              position: "left" as const,
              title: {
                text: "Attendance",
              },
              clip: true,
              backgroundColor: "rgba(255, 99, 132, 0.5)",
            },
            y1: {
              type: "linear" as const,
              display: true,
              position: "right" as const,
              grid: {
                drawOnChartArea: false,
              },
              title: {
                text: "Result",
                color: "white",
              },
              backgroundColor: "rgba(53, 162, 235, 0.5)",
            },
          },
        }}
        data={{
          labels,
          datasets: [
            {
              label: "Attendance (%)",

              data: [79, 80, 70, 87, 89, 99],
              borderColor: "rgb(255, 99, 132)",
              backgroundColor: "rgba(255, 99, 132, 0.5)",
              yAxisID: "y",
            },
            {
              label: "Result (GPA)",
              data: [3.9, 3.78, 2.87, 2.4, 3.4, 2.78],
              borderColor: "rgb(53, 162, 235)",
              backgroundColor: "rgba(53, 162, 235, 0.5)",
              yAxisID: "y1",
            },
          ],
        }}
      />
    </div>
  );
}
