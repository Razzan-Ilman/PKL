import React from 'react';
import { useTheme } from '../context/ThemeContext';
import useScrollReveal from '../hooks/useScrollReveal';

const QuickSpecsGrid = ({ specs = [] }) => {
  const { isDark } = useTheme();
  const [ref, isVisible] = useScrollReveal({ threshold: 0.3 });

  const defaultSpecs = [
    { label: 'Tegangan', value: specs.voltage || 'N/A', icon: '⚡' },
    { label: 'Tipe Sensor', value: specs.type || 'N/A', icon: '📊' },
    { label: 'Interface', value: specs.interface || 'N/A', icon: '🔌' },
    { label: 'Akurasi', value: specs.accuracy || 'N/A', icon: '🎯' },
    { label: 'Konsumsi Daya', value: specs.power || 'N/A', icon: '🔋' },
    { label: 'Modul Utama', value: specs.module || 'N/A', icon: '📦' },
  ];

  return (
    <div
      ref={ref}
      className={`grid grid-cols-2 md:grid-cols-3 gap-4 p-6 rounded-xl backdrop-blur-sm border ${
        isDark
          ? 'bg-white/5 border-white/10'
          : 'bg-white/40 border-white/30'
      } ${isVisible ? 'animate-fade-up-reveal' : 'opacity-0'}`}
    >
      {defaultSpecs.map((spec, idx) => (
        <div
          key={idx}
          className={`flex flex-col items-center p-4 rounded-lg transition-all duration-300 ${
            isDark
              ? 'hover:bg-white/10'
              : 'hover:bg-white/40'
          }`}
          style={{
            animationDelay: isVisible ? `${idx * 50}ms` : '0ms',
          }}
        >
          <span className="text-2xl mb-2">{spec.icon}</span>
          <p className={`text-xs font-medium ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            {spec.label}
          </p>
          <p className={`text-sm font-bold mt-1 ${isDark ? 'text-cyan-300' : 'text-blue-600'}`}>
            {spec.value}
          </p>
        </div>
      ))}
    </div>
  );
};

export default QuickSpecsGrid;
