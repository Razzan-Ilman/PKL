import { useEffect, useRef } from 'react';

const useProximityGlow = (distance = 300) => {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleMouseMove = (e) => {
      const rect = element.getBoundingClientRect();
      const elementCenterX = rect.left + rect.width / 2;
      const elementCenterY = rect.top + rect.height / 2;

      const distanceFromCenter = Math.sqrt(
        Math.pow(e.clientX - elementCenterX, 2) + Math.pow(e.clientY - elementCenterY, 2)
      );

      if (distanceFromCenter < distance) {
        const intensity = 1 - distanceFromCenter / distance;
        element.style.setProperty('--glow-intensity', intensity);
        element.classList.add('proximity-active');
      } else {
        element.classList.remove('proximity-active');
        element.style.setProperty('--glow-intensity', 0);
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, [distance]);

  return ref;
};

export default useProximityGlow;
