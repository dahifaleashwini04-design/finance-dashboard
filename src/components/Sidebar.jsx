import React from "react";

import {
  FaWallet,
  FaChartPie,
  FaMoneyBill,
  FaPiggyBank,
  FaUserCircle
} from "react-icons/fa";

import { Link, useLocation } from "react-router-dom";

const Sidebar = ({ darkMode }) => {

  const location = useLocation();

  const menuItems = [

    {
      name: "Dashboard",
      icon: <FaWallet />,
      path: "/dashboard",
    },

    {
      name: "Transactions",
      icon: <FaMoneyBill />,
      path: "/dashboard",
    },

    {
      name: "Analytics",
      icon: <FaChartPie />,
      path: "/dashboard",
    },

    {
      name: "Profile",
      icon: <FaUserCircle />,
      path: "/profile",
    },

  ];

  return (

    <div
      className={`w-24 md:w-64 min-h-screen p-6 flex flex-col justify-between transition-all duration-300 ${
        darkMode
          ? "bg-gradient-to-b from-gray-900 to-black text-white"
          : "bg-gradient-to-b from-blue-900 to-indigo-700 text-white"
      }`}
    >

      {/* LOGO */}

      <div>

        <div className="flex items-center gap-3 mb-10">

          <FaPiggyBank className="text-2xl text-yellow-300" />

          <h1 className="hidden md:block text-2xl font-bold leading-tight">
            AshFin <br />
            Tracker
          </h1>

        </div>

        {/* MENU */}

        <ul className="space-y-2">

          {menuItems.map((item, index) => (

            <Link
              to={item.path}
              key={index}
            >

              <li
         className={`flex items-center gap-4 px-4 py-3 transition-all duration-300 hover:translate-x-2 ${
                  location.pathname === item.path
  ? "font-bold text-white"
  : "text-gray-300 hover:text-white"
                }`}
              >

                <div className="text-2xl">
                  {item.icon}
                </div>

                <span className="hidden md:block text-xl font-medium">
                  {item.name}
                </span>

              </li>

            </Link>

          ))}

        </ul>

      </div>

      {/* FOOTER */}

      <div className="hidden md:block text-sm text-gray-300 mt-10">

        <p>
          © 2026 AshFin Tracker
        </p>

        <p className="mt-2">
          Smart Personal Finance Manager 💰
        </p>

      </div>

    </div>
  );
};

export default Sidebar;