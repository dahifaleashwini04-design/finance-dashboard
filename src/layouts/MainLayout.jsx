import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

const MainLayout = ({ children }) => {

  const [darkMode, setDarkMode] =
    useState(false);

  return (

    <div
      className={`flex min-h-screen transition-all duration-300 ${
        darkMode
          ? "bg-gradient-to-br from-gray-900 to-black text-white"
          : "bg-gradient-to-br from-blue-50 to-indigo-100 text-black"
      }`}
    >

      {/* SIDEBAR */}

      <Sidebar darkMode={darkMode} />

      {/* MAIN CONTENT */}

      <main className="flex-1 p-4 md:p-8 overflow-auto">

        {/* TOP BAR */}

        <div className="flex justify-end mb-6">

          <button
            onClick={() =>
              setDarkMode(!darkMode)
            }
            className={`px-5 py-2 rounded-2xl font-semibold shadow-lg transition duration-300 ${
              darkMode
                ? "bg-yellow-400 text-black hover:bg-yellow-300"
                : "bg-gray-900 text-white hover:bg-black"
            }`}
          >

            {darkMode
              ? "☀ Light Mode"
              : "🌙 Dark Mode"}

          </button>

        </div>

        {/* PAGE CONTENT */}

        <div
          className={`rounded-3xl p-2 ${
            darkMode
              ? "text-white"
              : "text-black"
          }`}
        >

          {children}

        </div>

      </main>

    </div>
  );
};

export default MainLayout;