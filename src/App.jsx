import React from "react";
import { Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import DynamicGradientBg from "./components/DynamicGradientBg";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Learning from "./pages/Learning";
import DeviceDetail from "./pages/DeviceDetail";
import DeviceComponents from "./pages/DeviceComponents";
import Flashcards from "./pages/Flashcards";
import About from "./pages/About";

function AppContent() {
  return (
    <div className="min-h-screen text-gray-800 dark:text-gray-100 transition-colors duration-300">
      <DynamicGradientBg />
      <Navbar />
      <main className="pt-14 pb-10 relative z-10">
        <div className="center-max">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/learning" element={<Learning />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/device/:id" element={<DeviceDetail />} />
            <Route path="/device/:id/components" element={<DeviceComponents />} />
            <Route path="/device/:id/flashcards" element={<Flashcards />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
