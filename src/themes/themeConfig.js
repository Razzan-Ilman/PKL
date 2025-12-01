// Konfigurasi warna tema light dan dark dengan 4 lapisan
export const themeConfig = {
  light: {
    // Layer 1: Gradient dasar (Pastel Vibrant Aurora)
    gradient: {
      from: '#e8f2ff',      // Sky blue pastel
      via: '#f0e8ff',       // Lavender mist
      to: '#ffe8f0',        // Soft peach pink
      angle: 135,
      stops: [
        { color: '#e8f2ff', position: 0 },
        { color: '#f0e8ff', position: 40 },
        { color: '#f5e8ff', position: 60 },
        { color: '#ffe8f0', position: 100 },
      ]
    },
    // Layer 2: Accent glow
    glows: [
      {
        color: 'rgba(200, 180, 255, 0.2)',  // Lavender glow
        position: { x: '15%', y: '15%' },
        size: 50,
      },
      {
        color: 'rgba(255, 200, 180, 0.15)',  // Peach glow
        position: { x: '85%', y: '85%' },
        size: 40,
      },
      {
        color: 'rgba(180, 220, 255, 0.12)',  // Sky glow
        position: { x: '70%', y: '30%' },
        size: 35,
      }
    ],
    // Layer 3: Pattern opacity
    patternOpacity: 0.35,
    // Layer 4: Noise opacity
    noiseOpacity: 0.05,
  },
  dark: {
    // Layer 1: Gradient dasar (Deep Space Soft Vibrant)
    gradient: {
      from: '#0a0f2e',      // Deep indigo
      via: '#1a0f4a',       // Electric sapphire zone
      to: '#2b1744',        // Cosmic violet
      angle: 180,
      stops: [
        { color: '#0a0f2e', position: 0 },
        { color: '#1a0f4a', position: 40 },
        { color: '#1f1450', position: 70 },
        { color: '#2b1744', position: 100 },
      ]
    },
    // Layer 2: Accent glow
    glows: [
      {
        color: 'rgba(100, 130, 255, 0.22)',  // Sapphire glow
        position: { x: '25%', y: '25%' },
        size: 45,
      },
      {
        color: 'rgba(180, 120, 255, 0.18)',  // Violet glow
        position: { x: '75%', y: '70%' },
        size: 50,
      },
      {
        color: 'rgba(80, 100, 200, 0.15)',   // Deep blue glow
        position: { x: '50%', y: '50%' },
        size: 60,
      }
    ],
    // Layer 3: Pattern opacity
    patternOpacity: 0.3,
    // Layer 4: Noise opacity
    noiseOpacity: 0.04,
  }
};

export default themeConfig;
