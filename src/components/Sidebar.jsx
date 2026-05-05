import { useState } from "react";

export default function Sidebar({ setPage, page }) {
  const [search, setSearch] = useState("");

  const menu = [
    { name: "Dashboard", icon: "📊" },
    { name: "Tasks", icon: "📋" },
    { name: "Calendar", icon: "📅" },
    { name: "Analytics", icon: "📈" },
    { name: "Focus", icon: "⏱️" },
  ];

  return (
    <div className="w-64 h-screen p-6 flex flex-col gap-6 
      bg-white text-gray-900 
      dark:bg-gray-900 dark:text-white
      border-r border-gray-200 dark:border-gray-700">

      <h1 className="text-xl font-bold">🚀 StudyPro</h1>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="input"
      />

      {/* MENU */}
      <div className="flex flex-col gap-2">
        {menu.map((item) => (
          <button
            key={item.name}
            onClick={() => setPage(item.name)}
            className={`flex items-center gap-3 px-4 py-2 rounded-lg transition
              ${
                page === item.name
                  ? "bg-blue-500 text-white"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800"
              }`}
          >
            <span>{item.icon}</span>
            {item.name}
          </button>
        ))}
      </div>

      <div className="mt-auto text-sm text-muted">
        v1.0 Smart Planner
      </div>
    </div>
  );
}