# 📦 Device Components Page - Documentation

## Overview
Halaman **DeviceComponents** menampilkan komponen-komponen IoT yang unik untuk setiap modul dengan desain gradien modern yang mengikuti tema light/dark secara otomatis.

## 🎯 Fitur Utama

### ✅ Data Komponen yang Akurat
- **Smart Watering**: 5 komponen (Soil Moisture Sensor, Submersible Pump, NodeMCU, LED, Power Supply)
- **Smartcard Saga**: 5 komponen (RFID RC522, RFID Card/Tag, NodeMCU, Buzzer, LED)
- **Home Automation**: 5 komponen (Relay Module, NodeMCU, Lampu/Beban, Manual Switch, Power Supply)
- **Environmental Sensor**: 5 komponen (DHT11/DHT22, MQ Gas Sensor, LDR, NodeMCU, OLED Display)
- **Center of Gravity**: 5 komponen (MPU6050, NodeMCU, Frame Mekanik, LED, Power Cable)

### 🎨 Desain Anti-Flat
- **Light Theme**: Menggunakan pastel gradients yang berbeda untuk setiap device
  - Smart Watering: Blue → Cyan → Teal
  - Smartcard Saga: Purple → Fuchsia → Pink
  - Home Automation: Amber → Orange → Rose
  - Environmental Sensor: Green → Emerald → Teal
  - Center of Gravity: Indigo → Violet → Purple

- **Dark Theme**: Space gradient dengan subtle glow yang unik
  - Setiap card memiliki hover glow yang berbeda warna
  - Border dengan opacity rendah untuk efek futuristik

### 📐 Responsive Layout
- **Mobile (< 768px)**: 1 kolom
- **Tablet (768px - 1024px)**: 2 kolom
- **Desktop (> 1024px)**: 3 kolom
- Gap konsisten: 24px (md:32px)

### 🏷️ Category Badge System
Setiap komponen memiliki badge kategori dengan warna yang berbeda:
- **Sensor**: Blue/Cyan
- **Actuator**: Purple/Pink
- **Controller**: Green/Emerald
- **Indicator**: Amber/Orange
- **Power**: Red/Rose
- **Media**: Indigo/Violet
- **Load**: Yellow/Amber
- **Control**: Teal/Cyan
- **Display**: Slate/Gray
- **Mechanical**: Stone/Neutral

### ⚡ Interactive Effects
- **Hover Effects**:
  - Card lift: `-translate-y-1`
  - Shadow amplification (berbeda per device)
  - Icon scale: `scale-110`
  - Gradient overlay: opacity transition
  
- **Smooth Transitions**: 300ms ease-out

## 📂 File Structure

```
src/
├── data/
│   └── deviceComponents.js    # Data komponen untuk semua device
├── pages/
│   └── DeviceComponents.jsx   # Halaman rendering komponen
└── App.jsx                     # Router configuration
```

## 🛣️ Routing

### URL Pattern
```
/device/:id/components
```

### Contoh URL
- `/device/smart-watering/components`
- `/device/smartcard-saga/components`
- `/device/home-automation/components`
- `/device/environment-sensor/components`
- `/device/center-of-gravity/components`

### Routes dalam App.jsx
```jsx
<Route path="/device/:id/components" element={<DeviceComponents />} />
```

## 📊 Data Structure

### deviceComponents.js
```javascript
export const deviceComponents = {
  'device-id': {
    id: 'device-id',
    name: 'Device Name',
    components: [
      {
        id: 1,
        name: 'Component Name',
        description: 'Detailed description...',
        icon: 'lucide-icon-name',
        category: 'sensor|actuator|controller|...'
      }
    ]
  }
}
```

## 🎨 Styling Guidelines

### Card Styling
- **Min Height**: 200px
- **Padding**: 24px (p-6)
- **Border Radius**: 16px (rounded-2xl)
- **Shadow**: shadow-lg base, amplified on hover
- **Border**: 1px dengan opacity 50% (light) atau 20% (dark)

### Typography
- **Title**: text-lg (18px), font-bold, tracking-tight
- **Description**: text-sm (14px), leading-relaxed
- **Category Badge**: text-xs (12px), font-semibold, tracking-wide

### Color Palette per Device

#### Smart Watering (Water Theme)
```css
Light: from-blue-50 via-cyan-50 to-teal-50
Dark: from-blue-950/40 via-cyan-950/40 to-teal-950/40
Hover Glow: rgba(6,182,212,0.25) / rgba(21,243,255,0.3)
```

#### Smartcard Saga (RFID Theme)
```css
Light: from-purple-50 via-fuchsia-50 to-pink-50
Dark: from-purple-950/40 via-fuchsia-950/40 to-pink-950/40
Hover Glow: rgba(217,70,239,0.25) / rgba(217,70,239,0.3)
```

#### Home Automation (Warm Theme)
```css
Light: from-amber-50 via-orange-50 to-rose-50
Dark: from-amber-950/40 via-orange-950/40 to-rose-950/40
Hover Glow: rgba(251,146,60,0.25) / rgba(251,146,60,0.3)
```

#### Environmental Sensor (Nature Theme)
```css
Light: from-green-50 via-emerald-50 to-teal-50
Dark: from-green-950/40 via-emerald-950/40 to-teal-950/40
Hover Glow: rgba(16,185,129,0.25) / rgba(16,185,129,0.3)
```

#### Center of Gravity (Motion Theme)
```css
Light: from-indigo-50 via-violet-50 to-purple-50
Dark: from-indigo-950/40 via-violet-950/40 to-purple-950/40
Hover Glow: rgba(129,140,248,0.25) / rgba(129,140,248,0.3)
```

## 🔗 Navigation Flow

### User Journey
1. **Dashboard** → Click device card
2. **DeviceDetail** → Click "Lihat Komponen"
3. **DeviceComponents** (YOU ARE HERE) → View all components
4. **DeviceComponents** → Click "Belajar dengan Flashcards"
5. **Flashcards** → Interactive learning

### Navigation Buttons
- **Back to Detail**: Gray gradient button with arrow
- **Go to Flashcards**: Blue-purple gradient button with zap icon

## 📝 Usage Example

### Accessing the page programmatically:
```jsx
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();
navigate(`/device/smart-watering/components`);
```

### Linking from other pages:
```jsx
<Link to={`/device/${deviceId}/components`}>
  View Components
</Link>
```

## 🚀 Quick Start

1. **Data sudah tersedia** di `src/data/deviceComponents.js`
2. **Page sudah dibuat** di `src/pages/DeviceComponents.jsx`
3. **Route sudah ditambahkan** di `src/App.jsx`
4. **Link sudah diintegrasikan** di `DeviceDetail.jsx`

Halaman siap digunakan! Akses melalui:
```
http://localhost:5173/device/smart-watering/components
```

## 🎯 Key Points

✅ **Tidak ada komponen generik** - Semua data spesifik per device
✅ **Desain unik per device** - Setiap device punya gradient warna sendiri
✅ **Responsive grid** - 1→2→3 kolom otomatis
✅ **Dark/Light theme** - Otomatis mengikuti sistem
✅ **Smooth animations** - Hover effects dan transitions
✅ **Clear typography** - Contrast tinggi, mudah dibaca
✅ **Proper spacing** - Konsisten gap-6/gap-8

## 📸 Visual Preview

### Card Anatomy
```
┌─────────────────────────────────────┐
│ [Icon] Component Name               │
│        [Category Badge]             │
│                                     │
│ Detailed description explaining     │
│ how this component works and its    │
│ role in the IoT system...           │
│                                     │
│ [Gradient Overlay on Hover]         │
└─────────────────────────────────────┘
```

## 🛠️ Customization

### Adding New Device
1. Add device data to `deviceComponents.js`
2. Add color gradient to `deviceCardGradients` object
3. Icons will auto-map from `iconMap`

### Changing Colors
Edit the `deviceCardGradients` object in `DeviceComponents.jsx`:
```javascript
'your-device-id': {
  light: 'bg-gradient-to-br from-... via-... to-...',
  dark: 'bg-gradient-to-br from-... via-... to-...',
  hoverLight: 'hover:shadow-[0_8px_30px_rgba(...)]',
  hoverDark: 'dark:hover:shadow-[0_8px_30px_rgba(...)]',
  border: 'border border-.../50 dark:border-.../20'
}
```

## 📦 Dependencies
- `react-router-dom` - For routing and navigation
- `lucide-react` - For component icons
- `tailwindcss` - For styling

---

**Created by**: Antigravity AI  
**Date**: 2025-12-01  
**Version**: 1.0.0
