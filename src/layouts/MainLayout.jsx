import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

const MainLayout = ({ children }) => {

  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      className={`flex min-h-screen ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gray-100 text-black"
      }`}
    >

      <Sidebar darkMode={darkMode} />

      <main className="flex-1 p-8">

        <div className="flex justify-end mb-6">

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-blue-600 text-white px-5 py-2 rounded-xl"
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>

        </div>

        {children}

      </main>

    </div>
  );
};

export default MainLayout;