import Loading from "@/components/loading";
import UserModal from "@/components/modal/user-modal";
import UserTable from "@/components/table/user-table";
import React, { FC, Suspense } from "react";

interface Props {
  searchParams: Promise<{ show?: string }>;
}

const UsersPage: FC<Props> = async ({ searchParams }) => {
  const { show } = await searchParams;
  console.log(show);

  return (
    <div className="page">
      <h1 className="title">Kullanıcılar</h1>

      {/* Loader i sayfanin istedigimiz yerinde gosterebiliyoruz. Sayfanin statik olan kisimlari ekranda kalir boylelikle */}
      <Suspense fallback={<Loading designs="my-20" />}>
        <UserTable />
      </Suspense>

      {show && <UserModal userId={show} />}
    </div>
  );
};

export default UsersPage;
