"use client";

import { banUser } from "@/utils/service";
import { useRouter } from "next/navigation";
import React, { FC, useState } from "react";
import { BiTrash } from "react-icons/bi";
import { toast } from "react-toastify";

interface Props {
  id: string;
}

const BanButton: FC<Props> = ({ id }) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const route = useRouter();

  const handleBan = async () => {
    try {
      setIsLoading(true);
      if (!confirm("Kullaniciyi silmek istediginizden emin misiniz?")) return;
      await banUser(id);
      route.refresh();
      toast.success("Kullanıcı engellendi.");
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleBan}
      className="button hover:bg-red-200 text-red-500 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
    >
      <BiTrash className="size-5" />
    </button>
  );
};

export default BanButton;
