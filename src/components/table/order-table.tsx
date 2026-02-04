import { getOrders } from "@/utils/service";
import React, { FC } from "react";
import TableWrapper from "./table-wrapper";

const OrderTable: FC = async () => {
  const orders = await getOrders();

  return (
    <TableWrapper>
      <thead>
        <tr>
          <th>#</th>
          <th>Sipariş Tarihi</th>
          <th>Ürün Sayısı</th>
          <th>Toplam Fiyat</th>
          <th>Adres</th>
          <th>Durum</th>
        </tr>
      </thead>

      <tbody>
        {orders.map((order) => (
          <tr key={order.id}>
            <td>{order.id}</td>
            <td>
              {new Date(order.order_date).toLocaleDateString("tr", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            </td>
            <td>
              {order.items.reduce(
                (total, item) => (total = total + item.quantity),
                0
              )}
            </td>
            <td className="text-green-600">{order.total_price} ₺</td>
            <td className="">{order.shipping_address.city}</td>
            <td
              className={`${
                order.status === ""
              } py-1 px-2 rounded-lg text-center`}
            >
              <span
                className={`py-1 px-2 rounded-lg shadow text-center ${
                  order.status === "Shipped"
                    ? "bg-blue-600/20 text-blue-600"
                    : order.status === "Delivered"
                    ? "bg-green-600/20 text-green-600"
                    : order.status === "Processing"
                    ? "bg-yellow-600/20 text-yellow-600"
                    : "bg-gray-600/20 text-gray-600"
                }`}
              >
                {order.status}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </TableWrapper>
  );
};

export default OrderTable;
