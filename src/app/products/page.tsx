import Cart from "@/components/products/cart";
import { getProducts } from "@/utils/service";
import Link from "next/link";
import React, { FC } from "react";
import { BiPlus } from "react-icons/bi";

const ProductsPage: FC = async () => {
  const products = await getProducts();
  console.log(products);
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-gray-100 p-6">
      <div className=" ">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Ürünler</h1>
            <p className="text-gray-600">Tüm ürünlerinizi yönetin</p>
          </div>
          <Link
            href={"/products/create"}
            className="bg-linear-to-r from-blue-600 to-indigo-600 text-white px-5 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition shadow-lg hover:shadow-xl transfrom hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
          >
            <BiPlus />
            <span>Yeni Ürün Ekle</span>
          </Link>
        </div>

        {/* }\Urunlerin Listesi */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <Cart product={product} key={product.id} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
