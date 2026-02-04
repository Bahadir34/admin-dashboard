"use client";

import { FC } from "react";
import { Line } from "react-chartjs-2";
import "chart.js/auto";
import { Data } from "@/types";

interface Props {
  data: Data;
}

const LineGraph: FC<Props> = ({ data }) => {
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: true,
        text: "Satışlar",
      },
    },
  };

  return <Line data={data} options={options} className=" " />;
};

export default LineGraph;
