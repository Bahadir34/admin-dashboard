import ProductForm from "@/components/products/product-form";
import { Product } from "@/types";
import { getProduct } from "@/utils/service";
import { notFound } from "next/navigation";
import { FC } from "react";

interface Props {
  params: Promise<{ slug: string[] }>;
}

const Page: FC<Props> = async ({ params }) => {
  const { slug } = await params;

  let product: Product | null = null;

  if (slug[0] === "edit" && slug[1]) {
    try {
      product = await getProduct(slug[1]);

      if (!product) return notFound();

      console.log(product);
    } catch (error) {
      console.log(error instanceof Error && error.message);

      notFound();
    }
  }

  const pageTitle = product ? "Ürünü Düzenle" : "Yeni Ürün Oluştur";

  return (
    <div className="page container mx-auto p-4 md:p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="title">{pageTitle}</h1>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <ProductForm product={product} />
      </div>
    </div>
  );
};

export default Page;
