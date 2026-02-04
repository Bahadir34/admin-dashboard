import { Product } from "@/types";
import { categories, inputs } from "@/utils/constants";
import { FC } from "react";
import Field from "./field";
import ImagePreview from "./image-preview";
import { createProduct, updateProduct } from "@/utils/service";
import { redirect } from "next/navigation";
import { isRedirectError } from "next/dist/client/components/redirect-error";

// buraya action aninda kullanilacak donksiyon yazilir. Bu yontem sayesinde client komponent yapmadan
// formu yonetebiliriz

const handleSubmit = async (formData: FormData) => {
  "use server"; // fonksiyon server de calicacak

  // form verileri alinacak
  const id = formData.get("id") as string;
  const name = formData.get("name") as string;
  const brand = formData.get("brand") as string;
  const price = formData.get("price") as string;
  const stock = formData.get("stock") as string;
  const rating = formData.get("rating") as string;
  const reviews_count = formData.get("reviews_count") as string;
  const category = formData.get("category") as string;
  const image_url = formData.get("image_url") as string;
  const description = formData.get("description") as string;

  // urun bilgilerini nesne haline getirelim
  const productData = {
    name,
    brand,
    price: Number(price),
    stock: Number(stock),
    rating: Number(rating),
    reviews_count: Number(reviews_count),
    category,
    image_url,
    description,
  };

  console.log(productData);

  // guncelleme modundaysak patch istegi atacagiz, olusturma modundaysak put istegi atacagiz
  try {
    if (id) {
      await updateProduct(id, productData);
    } else {
      await createProduct(productData);
    }

    // todo : kullaniciyi yonlendir
    redirect("/products"); // redirect methodu hata firlatarak calisan bir fonksiyondur. try-catch icinde kullanirsan bu hatayi try icinde yakalar ve yonlendirme olmaz
  } catch (error) {
    // alinan hata redirect kaynakliysa o zaman bu hatayi yeniden firlat ki redirect gorevini yapsin
    if (isRedirectError(error)) {
      throw error;
    }
    throw new Error("Ürün oluşurma hatası");
  }
};

interface Props {
  product: Product | null;
}
const ProductForm: FC<Props> = ({ product }) => {
  return (
    <form action={handleSubmit} className="space-y-6">
      {/* Duzenleme moduna ozel gizli input basiyoruz. */}
      {product && <input name="id" type="hidden" value={product.id} />}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Sol sutun */}
        <div className="space-y-6">
          {inputs.map((item, key) => (
            <Field key={key} label={item.label} htmlFor={item.name}>
              <input
                name={item.name}
                className="input"
                type={item.type}
                min={item.min}
                max={item.max}
                step={item.step}
                defaultValue={product?.[item.name as keyof Product]}
                required
              />
            </Field>
          ))}
          <Field htmlFor="category" label="Kategori">
            <select
              className="input"
              name="category"
              id="category"
              required
              defaultValue={product?.category}
            >
              {categories.map((category) => (
                <option value={category.value} key={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </Field>
        </div>

        {/* Sag sutun */}
        <div className="space-y-6">
          <Field htmlFor="image_url" label="Resim URL">
            <input
              type="text"
              className="input"
              name="image_url"
              id="image_url"
              defaultValue={product?.image_url}
            />
          </Field>

          {/* Image Preview */}
          <ImagePreview imageInputId="image_url" />

          {/* Urun Aciklamasi */}
          <Field htmlFor="description" label="Açıklama">
            <textarea
              name="description"
              id="description"
              className="input text-sm md:min-h-[220px]"
              required
              rows={5}
              defaultValue={product?.description}
            ></textarea>
          </Field>
        </div>
      </div>
      <div className="flex justify-end pt-4">
        <button
          type="submit"
          className="px-6 py-2 rounded-md text-white transition bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 cursor-pointer disabled:cursor-not-allowed"
        >
          {product ? "Güncelle" : "Oluştur"}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
