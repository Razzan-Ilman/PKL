# IoT Learning Platform

Platform pembelajaran interaktif untuk mempelajari 6 perangkat IoT dengan sistem flashcard dan detail komponen.

## ✨ Features

- **Dashboard** - Grid 6 perangkat IoT dengan desain card yang menarik
- **Device Detail** - Informasi lengkap fungsi dan cara kerja setiap perangkat
- **Flashcards** - Kartu flip interaktif untuk mempelajari komponen perangkat
- **Responsive Design** - Tampilan optimal di desktop, tablet, dan mobile
- **Clean Navigation** - Routing yang smooth menggunakan React Router

## 🛠️ Tech Stack

**Frontend:**
- React 18 + Vite
- React Router DOM
- Tailwind CSS
- Pure CSS Animations (no Framer Motion)

**Development:**
- npm
- PostCSS + Autoprefixer

## 📁 Project Structure

```
iot-learning/
├─ src/
│  ├─ data/
│  │  └─ devices.js          # Static data 6 devices
│  ├─ pages/
│  │  ├─ Dashboard.jsx       # Landing page with device grid
│  │  ├─ DeviceDetail.jsx    # Individual device info
│  │  └─ Flashcards.jsx      # Component flashcards page
│  ├─ components/
│  │  └─ FlipCard.jsx        # Flip card component
│  ├─ App.jsx                # Routing configuration
│  ├─ main.jsx
│  └─ index.css              # Tailwind directives
├─ tailwind.config.js
├─ postcss.config.js
├─ vite.config.js
└─ package.json
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation

```bash
# Navigate to project directory
cd d:\pkl\2\iot-learning

# Install dependencies (already done if following setup)
npm install

# Run development server
npm run dev
```

The app will be available at `http://localhost:5173`

## 📝 Setup from Scratch

If you need to recreate this project:

```bash
# 1. Create Vite + React project
npm create vite@latest iot-learning -- --template react
cd iot-learning

# 2. Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer @tailwindcss/postcss

# 3. Install React Router
npm install react-router-dom

# 4. Run development server
npm run dev
```

## 🎯 How to Use

### 1. View Dashboard
- Open `http://localhost:5173`
- See 6 device cards displayed in a responsive grid

### 2. Navigate to Device Detail
- Click any device card
- View device function and step-by-step how-it-works
- Click "Back to Dashboard" to return

### 3. Explore Flashcards
- From device detail page, click "View Flashcards - Komponen Perangkat"
- Click any flashcard to flip and see component description
- Click again to flip back

## ✅ Verification Checklist

### Milestone 1: Dashboard
- [x] Dashboard visible at `/`
- [x] 6 device cards displayed
- [x] Cards show title + brief description
- [x] Responsive grid (1/2/3 columns)
- [x] Gradient background styling

### Milestone 2: Device Detail
- [x] Clicking card navigates to `/device/:id`
- [x] Detail page shows device title, brief, function
- [x] How-it-works displayed as ordered list
- [x] Back button navigates to dashboard
- [x] "View Flashcards" button present

### Milestone 3: Flashcards
- [x] Flashcards page at `/flashcards/:id`
- [x] All device components displayed as flip cards
- [x] Click card → flips to show description
- [x] Click again → flips back
- [x] Smooth CSS 3D flip animation

## 🎨 Design Features

- **Gradient Backgrounds** - Blue to indigo gradients
- **Card Hover Effects** - Border and shadow transitions
- **3D Flip Animation** - Pure CSS with backface visibility
- **Icon Placeholders** - Gradient circular icons
- **Responsive Typography** - Scales from mobile to desktop

## 📊 Device Data

The platform includes 6 IoT devices:

1. **Home Automation** - Smart home control system
2. **Smartcard Saga** - RFID attendance system
3. **Center of Gravity** - Weight distribution sensor
4. **Robotic Flex Sensor** - Flex sensor for robot control
5. **Environmental Sensor** - Temperature, humidity, air quality monitor
6. **Smart Watering** - Automated plant watering system

## 🔧 Configuration Files

**tailwind.config.js** - Tailwind content paths  
**postcss.config.js** - PostCSS with @tailwindcss/postcss  
**vite.config.js** - Vite build configuration

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 767px (1 column)
- **Tablet**: 768px - 1023px (2 columns)
- **Desktop**: 1024px+ (3 columns)

## 🐛 Troubleshooting

### PostCSS Error
If you see PostCSS plugin error, ensure you have `@tailwindcss/postcss` installed:
```bash
npm install -D @tailwindcss/postcss
```

### Blank Page
Check browser console for errors. Common issues:
- Missing dependencies - run `npm install`
- Port already in use - kill process on port 5173

### Routing Not Working
Ensure `react-router-dom` is installed:
```bash
npm install react-router-dom
```

## 🚀 Building for Production

```bash
# Create optimized production build
npm run build

# Preview production build
npm run preview
```

Build output will be in `dist/` folder.

## 📈 Performance Tips

- All animations use CSS transforms (GPU-accelerated)
- No heavy libraries (no Framer Motion in MVP)
- Static data (no API calls, instant loading)
- Optimized bundle with Vite

## ♿ Accessibility

- Semantic HTML structure
- Keyboard navigation support
- Hover states for interactive elements
- Clear visual hierarchy

## 🎓 Learning Concepts

This project demonstrates:

1. **Component Architecture** - Reusable components
2. **React Router** - Multi-page navigation with SPA
3. **Tailwind CSS** - Utility-first styling
4. **CSS Animations** - Pure CSS 3D transforms
5. **useState Hook** - Managing flip state
6. **useParams Hook** - Dynamic routing parameters

## 📄 License

Educational project - free to use and modify

## 👨‍💻 Development Notes

**MVP Approach**: Built incrementally in 3 milestones
- Milestone 1: Basic dashboard
- Milestone 2: Device detail pages
- Milestone 3: Flashcards

**Optional Enhancements** (not implemented in MVP):
- Theme toggle (dark/light mode)
- Framer Motion animations
- Star background
- Backend API integration

---

**Created**: 2025-11-26  
**Version**: 1.0.0 (MVP)
