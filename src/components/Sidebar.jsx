import React from "react";
import { FaWallet, FaChartPie, FaMoneyBill } from "react-icons/fa";

const Sidebar = ({ darkMode }) => {
  return (
    <div
  className={`w-20 md:w-64 min-h-screen p-6 text-white ${
    darkMode
      ? "bg-black"
      : "bg-blue-900"
  }`}
>
      <h1 className="text-2xl font-bold mb-10">
      <span className="hidden md:block">
       Finance Dashboard
      </span>
      </h1>

      <ul className="space-y-6">
        <li className="flex items-center gap-3 cursor-pointer hover:text-yellow-300">
          <FaWallet />
         <span className="hidden md:block">
         Dashboard
        </span>
        </li>

        <li className="flex items-center gap-3 cursor-pointer hover:text-yellow-300">
          <FaMoneyBill />
          <span className="hidden md:block">
          Transactions
          </span>
          </li>

        <li className="flex items-center gap-3 cursor-pointer hover:text-yellow-300">
          <FaChartPie />
          <span className="hidden md:block">
         Analytics
        </span>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;