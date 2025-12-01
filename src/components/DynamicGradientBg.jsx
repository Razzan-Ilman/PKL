import React from 'react';
import { useTheme } from '../context/ThemeContext';
import '../styles/animations.css';

const DynamicGradientBg = () => {
  const { isDark } = useTheme();

  return (
    <>
      {/* Gradient layer - dynamic */}
      <div
        className={`fixed inset-0 z-0 ${isDark ? 'animate-gradient-shift-dark' : 'animate-gradient-shift-light'}`}
        aria-hidden="true"
      />

      {/* Subtle noise overlay */}
      <div
        className="fixed inset-0 z-0 opacity-5 mix-blend-soft-light"
        style={{
          backgroundImage: `url('data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Cfilter id="noise"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4"/%3E%3CfeDisplacementMap in="SourceGraphic" scale="0.5"/%3E%3C/filter%3E%3Crect width="100%" height="100%" filter="url(%23noise)" fill="rgba(0,0,0,0.03)" /%3E%3C/svg%3E')`,
          backgroundSize: '200px 200px',
        }}
        aria-hidden="true"
      />
    </>
  );
};

export default DynamicGradientBg;
