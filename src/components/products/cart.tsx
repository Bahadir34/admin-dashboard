import { Product } from "@/types";
import Image from "next/image";
import Link from "next/link";
import React, { FC } from "react";
import { FaStar } from "react-icons/fa";
import DeleteBtn from "./delete-btn";

interface Props {
  product: Product;
}

const Cart: FC<Props> = ({ product }) => {
  return (
    <div className="flex flex-col cursor-pointer group bg-white rounded-2xl shadow-sm hover:shadow-2xl transition duration-300 overflow-hidden border border-gray-100 hover:border-gray-200 transform hover:-translate-y-1">
      {/* Urun resmi */}
      <div className="h-52 relative overflow-hidden w-full">
        {/* resimlerin kaynaklari farkli farkli oldugu icin hepsini tek tek ekleyemedik. Bu yuzden optimizasyonlari kaldirdim. */}
        <Image
          src={product.image_url}
          alt={product.name}
          fill
          className="object-cover"
          unoptimized
        />
        <div className="absolute inset-0 bg-linear-to-t from-zinc-500 to-zinc-50 opacity-30 group-hover:opacity-0 transition duration-300"></div>
        <div className="absolute top-3 right-3">
          <span
            className={`  px-3 py-1 rounded-full text-xs font-semibold ${
              Number(product.stock) > 10
                ? "bg-green-100 text-green-500"
                : Number(product.stock) > 0
                ? "bg-yellow-100 text-yellow-500"
                : "bg-red-100 text-red-500"
            }`}
          >
            {Number(product.stock) > 0 ? `${product.stock} adet` : "Stok Yok"}
          </span>
        </div>
      </div>
      {/* Urun bilgileri */}
      <div className="flex flex-3   flex-col p-6 ">
        <div className="mb-4">
          <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-1 group-hover:text-blue-600 transition ">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500 font-medium">{product.brand}</p>
        </div>
        <p className="text-gray-700 text-sm mb-4 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((i, key) => (
              <FaStar
                key={`start-${key}`}
                className={`${
                  Math.floor(product.rating as number) > key
                    ? "text-yellow-500"
                    : "text-gray-200"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 ">
            {product.rating} ({product.reviews_count})
          </span>
        </div>

        {/* Fiyat */}
        <div className="mb-6">
          <span className="text-2xl font-bold text-gray-900">
            {Number(product.price).toFixed(2)} ₺
          </span>
        </div>

        {/* Butonlar */}
        <div className="flex  mt-auto gap-2">
          <Link
            href={`/products/edit/${product.id}`}
            className=" self-end flex-1 bg-blue-50 text-blue-600 px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-100 transition text-center border-blue-200 hover:border-blue-300"
          >
            Düzenle
          </Link>
          <DeleteBtn id={product.id} />
        </div>
      </div>
    </div>
  );
};

export default Cart;
