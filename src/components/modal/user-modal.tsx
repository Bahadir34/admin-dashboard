import { getUser } from "@/utils/service";
import Link from "next/link";
import React, { FC, use } from "react";
import { CgClose } from "react-icons/cg";

interface Props {
  userId: string;
}

const UserModal: FC<Props> = async ({ userId }) => {
  const user = await getUser(userId);

  // ekrana basilacak degerleri belirle
  const fields = [
    {
      label: "Email",
      value: user.email,
    },
    {
      label: "Telefon",
      value: user.phone,
    },
    {
      label: "Ülke",
      value: user.address.country,
    },
    {
      label: "Şehir",
      value: user.address.city,
    },
    {
      label: "Adres",
      value: `${
        user.address.street +
        " " +
        user.address.city +
        "/" +
        user.address.country
      }`,
    },
    {
      label: "Posta Kodu",
      value: user.address.postal_code,
    },
    {
      label: "Sipariş Sayısı",
      value: user.orders.length,
    },
  ];

  return (
    <div className="  backdrop-blur-sm bg-black/30 fixed inset-0 z-1000 transition duration-300 grid place-items-center">
      <div className="bg-white rounded-lg shadow py-6 px-10 pb-14 w-full max-w-md">
        <div className="flex justify-end items-center">
          <Link href={"/users"} className="button hover:bg-zinc-200 transition">
            <CgClose className="size-5" />
          </Link>
        </div>
        <div className="flex flex-col gap-5">
          <h1 className="text-4xl font-semibold text-center my-5 ">
            {user.name}
          </h1>

          <div className="flex flex-col gap-5">
            {fields.map((field, key) => (
              <div key={key} className="flex justify-between">
                <span>{field.label}</span>
                <span className="text-right font-semibold">{field.value}</span>
              </div>
            ))}
          </div>

          {user.orders.length > 0 && (
            <>
              <hr />
              <div>
                <div className="grid grid-cols-3">
                  <span className="text-center">Ürün ID</span>
                  <span className="text-center">Adet</span>
                  <span className="text-center">Toplam Fiyat</span>
                </div>

                <div className="flex flex-col gap-2 mt-2">
                  {user.orders.map((order) => (
                    <div
                      key={order.order_id}
                      className="bg-gray-100 p-2 rounded-lg grid grid-cols-3 font-semibold"
                    >
                      <span className="text-center">{order.order_id}</span>
                      <span className="text-center">{order.quantity}</span>
                      <span className="text-center">{order.total_price} ₺</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserModal;
