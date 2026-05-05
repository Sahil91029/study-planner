import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  // Load theme
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  // Toggle theme
  const toggleTheme = () => {
    if (dark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setDark(!dark);
  };

  return (
    <button
      onClick={toggleTheme}
      className="
        fixed top-4 right-4 z-50
        px-4 py-2 rounded-lg
        shadow-lg backdrop-blur-md
        bg-white/80 dark:bg-gray-800
        text-black dark:text-white
        border border-gray-200 dark:border-gray-700
        hover:scale-105 transition
      "
    >
      {dark ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}