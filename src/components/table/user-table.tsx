import { FC, use } from "react";
import TableWrapper from "./table-wrapper";
import { getUsers } from "@/utils/service";
import { BsEye } from "react-icons/bs";
import BanButton from "../button/ban-button";
import Link from "next/link";

const UserTable: FC = async () => {
  const users = await getUsers();

  return (
    <TableWrapper>
      <thead>
        <tr className="border-b border-zinc-300 shadow">
          <th>No</th>
          <th>İsim</th>
          <th>E-posta</th>
          <th>Ülke</th>
          <th>Şehir</th>
          <th>Sipariş Sayısı</th>
          <th>Eylem</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user, key) => (
          <tr key={key} className="border-b border-zinc-300">
            <td>{key + 1}</td>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.address.country}</td>
            <td>{user.address.city}</td>
            <td>{user.orders.length}</td>
            <td className="flex items-center justify-center gap-3">
              <Link
                href={`?show=${user.id}`}
                className="button hover:bg-gray-200 cursor-pointer"
              >
                <BsEye className="size-5" />
              </Link>
              <BanButton id={user.id} />
            </td>
          </tr>
        ))}
      </tbody>
    </TableWrapper>
  );
};

export default UserTable;
