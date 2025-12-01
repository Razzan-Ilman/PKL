import React from "react";
import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { toggleTheme, isDark } = useTheme();

  return (
    <button 
      aria-label="Toggle theme" 
      onClick={toggleTheme}
      className="relative w-12 h-7 rounded-full flex items-center p-1 bg-white/70 dark:bg-slate-700/60 border border-white/20 dark:border-white/10 transition-all duration-300 hover:shadow-lg"
    >
      <div className={`
        absolute w-5 h-5 rounded-full shadow-md transform transition-all duration-300
        ${isDark ? 'translate-x-6 bg-slate-200' : 'translate-x-0.5 bg-yellow-300'}
      `} />
      <span className="absolute left-1.5 text-xs">☀️</span>
      <span className="absolute right-1.5 text-xs">🌙</span>
    </button>
  );
}

