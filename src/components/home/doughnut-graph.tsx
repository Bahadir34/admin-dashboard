"use client";

import { Data } from "@/types";
import { FC } from "react";
import { Doughnut } from "react-chartjs-2";

interface Props {
  data: Data;
}
const DougnutGraph: FC<Props> = ({ data }) => {
  return <Doughnut data={data} />;
};

export default DougnutGraph;
