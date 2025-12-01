import React from 'react';
import { useTheme } from '../context/ThemeContext';

const SectionDivider = ({ variant = 'gradient' }) => {
  const { isDark } = useTheme();

  const getGradient = () => {
    if (isDark) {
      switch (variant) {
        case 'gradient':
          return 'linear-gradient(90deg, rgba(21, 243, 255, 0) 0%, rgba(21, 243, 255, 0.4) 50%, rgba(21, 243, 255, 0) 100%)';
        case 'dotted':
          return 'repeating-linear-gradient(90deg, rgba(122, 63, 255, 0.3) 0px, rgba(122, 63, 255, 0.3) 2px, transparent 2px, transparent 6px)';
        default:
          return 'linear-gradient(90deg, rgba(21, 243, 255, 0) 0%, rgba(122, 63, 255, 0.3) 50%, rgba(21, 243, 255, 0) 100%)';
      }
    } else {
      switch (variant) {
        case 'gradient':
          return 'linear-gradient(90deg, rgba(191, 215, 237, 0) 0%, rgba(191, 215, 237, 0.4) 50%, rgba(191, 215, 237, 0) 100%)';
        case 'dotted':
          return 'repeating-linear-gradient(90deg, rgba(220, 199, 255, 0.3) 0px, rgba(220, 199, 255, 0.3) 2px, transparent 2px, transparent 6px)';
        default:
          return 'linear-gradient(90deg, rgba(191, 215, 237, 0) 0%, rgba(220, 199, 255, 0.3) 50%, rgba(191, 215, 237, 0) 100%)';
      }
    }
  };

  return (
    <div
      className="my-12 md:my-16 h-px opacity-50"
      style={{ background: getGradient() }}
      aria-hidden="true"
    />
  );
};

export default SectionDivider;
