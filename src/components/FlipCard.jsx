import React, { useState } from "react";
import { useTheme } from "../context/ThemeContext";

export default function FlipCard({ item }) {
  const [flipped, setFlipped] = useState(false);
  const { isDark } = useTheme();

  return (
    <div className="w-full h-full perspective-[1200px]">
      {/* Card container */}
      <div
        className="relative w-full h-full cursor-pointer transition-transform duration-500 ease-out"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
        onClick={() => setFlipped(!flipped)}
      >
        {/* FRONT SIDE */}
        <div
          className="absolute inset-0 rounded-2xl backdrop-blur-sm border border-white/30 dark:border-white/20 p-6 flex flex-col justify-between"
          style={{
            backfaceVisibility: "hidden",
            background: isDark
              ? "linear-gradient(135deg, rgba(26, 15, 74, 0.8), rgba(43, 23, 68, 0.8))"
              : "linear-gradient(135deg, rgba(232, 242, 255, 0.9), rgba(245, 232, 255, 0.9))",
          }}
        >
          {/* Icon & Title */}
          <div>
            <div className="text-5xl mb-4">{item.icon}</div>
            <h3 className="text-2xl font-bold mb-3 text-gray-800 dark:text-gray-100">
              {item.title}
            </h3>
          </div>

          {/* Description preview */}
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 mb-4">
              {item.desc}
            </p>
            <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-2">
              <span>👉 Klik untuk jawaban</span>
            </div>
          </div>
        </div>

        {/* BACK SIDE */}
        <div
          className="absolute inset-0 rounded-2xl backdrop-blur-sm border border-white/30 dark:border-white/20 p-6 flex flex-col justify-between"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            background: isDark
              ? "linear-gradient(135deg, rgba(122, 63, 255, 0.15), rgba(21, 243, 255, 0.15))"
              : "linear-gradient(135deg, rgba(191, 215, 237, 0.15), rgba(220, 199, 255, 0.15))",
          }}
        >
          {/* Answer Content */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100">
              {item.title}
            </h3>
            <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-200">
              {item.desc}
            </p>
          </div>

          {/* Back button hint */}
          <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-2">
            <span>👈 Klik untuk soal</span>
          </div>
        </div>
      </div>
    </div>
  );
}

