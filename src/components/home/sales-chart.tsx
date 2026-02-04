import { getOrders } from "@/utils/service";
import { FC } from "react";
import LineGraph from "./line-graph";

const SalesChart: FC = async () => {
  const orders = await getOrders();

  const labels = orders.map((order) =>
    new Date(order.order_date).toLocaleDateString("tr", {
      day: "2-digit",
      month: "short",
    })
  );

  const data = {
    labels,
    datasets: [
      {
        label: "Satışlar",
        data: orders.map((item) => item.total_price),
        borderColor: "rgb(255, 99, 132)",
        backgroundColor: "rgba(255, 99, 132, 0.5)",
        fill: true,
        borderDash: [10, 10],
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="bg-white rounded-lg p-16 shadow-md  size-full ">
      <h2 className="subtitle mb-5">Satışlar</h2>
      <div className="w-full h-full">
        <LineGraph data={data} />
      </div>
    </div>
  );
};

export default SalesChart;
