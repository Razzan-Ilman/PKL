import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const Tooltip = ({ children, content, delay = 100 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [timeoutId, setTimeoutId] = useState(null);
  const { isDark } = useTheme();

  const handleMouseEnter = () => {
    const id = setTimeout(() => setIsVisible(true), delay);
    setTimeoutId(id);
  };

  const handleMouseLeave = () => {
    if (timeoutId) clearTimeout(timeoutId);
    setIsVisible(false);
  };

  return (
    <div className="relative inline-block group" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      {children}
      {isVisible && (
        <div
          className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap z-50 backdrop-blur-md border ${
            isDark
              ? 'bg-slate-800/80 text-cyan-200 border-cyan-400/20'
              : 'bg-white/80 text-blue-700 border-blue-200/40'
          }`}
          style={{
            animation: 'fadeInScale 0.2s ease-out forwards',
          }}
        >
          {content}
          <div
            className={`absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 ${
              isDark ? 'bg-slate-800/80' : 'bg-white/80'
            }`}
            style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
          />
        </div>
      )}
    </div>
  );
};

export default Tooltip;
