import { FC } from "react";
import DougnutGraph from "./doughnut-graph";
import { getProducts } from "@/utils/service";
import { Product } from "@/types";

const CategoryChart: FC = async () => {
  // apiden urunleri al
  const products = await getProducts();

  // Kategorilere göre sayım döndüren doğru bir reduce
  const categories = products.reduce(
    (acc: { [category: string]: number }, item: Product) => {
      const category = item.category as string;
      acc[category] = (acc[category] || 0) + 1;
      return acc;
    },
    {}
  );
  const values = Object.values(categories);
  const keys = Object.keys(categories);

  const data = {
    labels: keys,
    datasets: [
      {
        label: "Ürün Sayısı",
        data: values,
        backgroundColor: [
          "rgba(255, 99, 132, 0.2)",
          "rgba(54, 162, 235, 0.2)",
          "rgba(255, 206, 86, 0.2)",
          "rgba(75, 192, 192, 0.2)",
          "rgba(153, 102, 255, 0.2)",
          "rgba(255, 159, 64, 0.2)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
          "rgba(255, 159, 64, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="bg-white rounded-lg size-full  p-5 shadow-md   ">
      <h2 className="subtitle mb-5">Kategoriler</h2>
      <div className="w-full  ">
        <DougnutGraph data={data} />
      </div>
    </div>
  );
};

export default CategoryChart;
