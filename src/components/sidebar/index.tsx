"use client";

import { links } from "@/utils/constants";
import { FC, useState } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import NavItem from "./nav-item";

const Sidebar: FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const toggleSidebar = () => setIsOpen((prev) => !prev);

  return (
    <div
      className={`overflow-hidden sticky top-0 left-0 z-100 h-screen flex flex-col gap-5 border-r border-zinc-300 transition duration-300 shadow-lg bg-white text-gray-500 ${
        isOpen ? "min-w-[140px]" : "min-w-[60px]"
      }`}
    >
      <button
        onClick={toggleSidebar}
        className="cursor-pointer flex items-center justify-center p-5 text-2xl hover:text-blue-400 transition"
      >
        <RxHamburgerMenu
          className={`transition duration-300 ${isOpen && "rotate-90"}`}
        />
      </button>

      <div className="overflow-hiden">
        {links.map((i, key) => (
          <NavItem item={i} key={key} isOpen={isOpen} />
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
