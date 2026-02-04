"use client";

import { deleteProduct } from "@/utils/service";
import { useRouter } from "next/navigation";
import React, { FC, useState } from "react";
import { toast } from "react-toastify";

interface Props {
  id: string;
}
const DeleteBtn: FC<Props> = ({ id }) => {
  const router = useRouter();

  const [isLoading, setIsLoadin] = useState<boolean>(false);
  const handleDelete = async () => {
    if (!confirm("Bu ürünü silmek istediğinizden emin misiniz?")) return;

    try {
      setIsLoadin(true);
      await deleteProduct(id);
      toast.success("Ürün başarıyla silindi");
      router.refresh();
    } catch (error) {
      if (error instanceof Error) {
        toast.error(`Kaldırma işlemi başarısız oldu. ${error.message}`);
      } else {
        toast.error(
          "Kaldırma işlemi başarısız oldu. Beklenmeyen bir hata oluştu."
        );
      }
      console.log(error);
    } finally {
      setIsLoadin(false);
    }
  };

  return (
    <button
      disabled={isLoading}
      onClick={handleDelete}
      className="cursor-pointer flex-1 bg-red-50 text-red-600 px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-red-100 transition text-center border-red-200 hover:border-red-300"
    >
      {isLoading ? "Siliniyor..." : "Sil"}
    </button>
  );
};

export default DeleteBtn;
