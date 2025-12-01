import React from 'react';
import { useTheme } from '../context/ThemeContext';

const AccentBlob = ({ position = 'top-left', size = 'md', animationSpeed = 'slow', variant = 'default' }) => {
  const { isDark } = useTheme();

  const sizeMap = {
    sm: 'w-48 h-48',
    md: 'w-80 h-80',
    lg: 'w-96 h-96',
    xl: 'w-[500px] h-[500px]',
  };

  const speedMap = {
    slow: 'animate-float-slow',
    medium: 'animate-float-medium',
    fast: 'animate-float-fast',
  };

  const positionMap = {
    'top-left': 'top-0 left-0 -translate-x-1/2 -translate-y-1/2',
    'top-right': 'top-0 right-0 translate-x-1/2 -translate-y-1/2',
    'bottom-left': 'bottom-0 left-0 -translate-x-1/2 translate-y-1/2',
    'bottom-right': 'bottom-0 right-0 translate-x-1/2 translate-y-1/2',
    'center': 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
  };

  const getGradient = () => {
    if (isDark) {
      switch (variant) {
        case 'aurora':
          return 'radial-gradient(circle, rgba(21, 243, 255, 0.4) 0%, rgba(122, 63, 255, 0.2) 50%, rgba(10, 15, 46, 0) 100%)';
        case 'mesh':
          return 'radial-gradient(circle at 30% 30%, rgba(122, 63, 255, 0.3) 0%, rgba(21, 243, 255, 0.15) 50%, rgba(10, 15, 46, 0) 100%)';
        default:
          return 'radial-gradient(circle, rgba(21, 243, 255, 0.25) 0%, rgba(10, 15, 46, 0) 100%)';
      }
    } else {
      switch (variant) {
        case 'aurora':
          return 'radial-gradient(circle, rgba(191, 215, 237, 0.4) 0%, rgba(220, 199, 255, 0.2) 50%, rgba(248, 242, 255, 0) 100%)';
        case 'mesh':
          return 'radial-gradient(circle at 30% 30%, rgba(220, 199, 255, 0.3) 0%, rgba(191, 215, 237, 0.15) 50%, rgba(248, 242, 255, 0) 100%)';
        default:
          return 'radial-gradient(circle, rgba(191, 215, 237, 0.25) 0%, rgba(248, 242, 255, 0) 100%)';
      }
    }
  };

  return (
    <div
      className={`absolute ${positionMap[position]} ${sizeMap[size]} ${speedMap[animationSpeed]} blur-3xl pointer-events-none`}
      style={{
        background: getGradient(),
        zIndex: -5,
      }}
      aria-hidden="true"
    />
  );
};

export default AccentBlob;
