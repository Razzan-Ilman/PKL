import React from 'react';
import { useTheme } from '../context/ThemeContext';
import '../styles/background.css';

const BackgroundLayer = () => {
  const { isDark } = useTheme();

  return (
    <div 
      className={`bg-root ${isDark ? 'dark' : 'light'}`}
      aria-label="Website background layers"
      role="presentation"
    >
      {/* Layer 1: Gradient Dasar */}
      <div className="bg-layer layer-gradient" aria-hidden="true" />
      
      {/* Layer 2: Accent Glow */}
      <div className="bg-layer layer-glow" aria-hidden="true" />
      
      {/* Layer 3: Pattern Lembut */}
      <div className="bg-layer layer-pattern" aria-hidden="true" />
      
      {/* Layer 4: Noise Overlay */}
      <div className="bg-layer layer-noise" aria-hidden="true" />
    </div>
  );
};

export default BackgroundLayer;
