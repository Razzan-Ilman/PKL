import React from "react";
import { useParams, Link } from "react-router-dom";
import { devices } from "../data/devices";
import AccentBlob from "../components/AccentBlob";
import SectionDivider from "../components/SectionDivider";
import QuickSpecsGrid from "../components/QuickSpecsGrid";
import useScrollReveal from "../hooks/useScrollReveal";

export default function DeviceDetail() {
  const { id } = useParams();
  const device = devices.find((d) => d.id === id);
  const [headerRef, headerVisible] = useScrollReveal();
  const [contentRef, contentVisible] = useScrollReveal();

  if (!device) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Device not found
      </div>
    );
  }

  return (
    <section className="max-w-4xl mx-auto px-6 mt-24 mb-28 relative">
      {/* Accent Blobs */}
      <AccentBlob position="top-right" size="lg" animationSpeed="slow" variant="mesh" />
      <AccentBlob position="bottom-left" size="md" animationSpeed="medium" variant="aurora" />

      <div className="relative z-20">
        {/* Back Link */}
        <Link
          to="/learning"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-blue-500 dark:hover:text-cyan-400 transition-colors duration-300 mb-8 group"
        >
          <svg
            className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Kembali ke Daftar
        </Link>

        <SectionDivider variant="gradient" />

        {/* Hero Title */}
        <div ref={headerRef} className={headerVisible ? 'animate-fade-up-reveal' : 'opacity-0'}>
          <h1 className="hero-gradient-light dark:hero-gradient-dark text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            {device.title}
          </h1>
          <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 mb-10 leading-relaxed">
            {device.brief}
          </p>
        </div>

        <SectionDivider variant="dotted" />

        {/* Quick Specs */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">Spesifikasi Cepat</h2>
          <QuickSpecsGrid
            specs={{
              voltage: device.voltage || '5V',
              type: device.type || 'Sensor',
              interface: device.interface || 'I2C/SPI',
              accuracy: device.accuracy || '±2%',
              power: device.power || '50mA',
              module: device.module || 'ESP32',
            }}
          />
        </div>

        <SectionDivider variant="gradient" />

        {/* Content Grid */}
        <div ref={contentRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Fungsi Umum */}
          <div className={`p-6 rounded-xl bg-white/50 dark:bg-white/10 backdrop-blur-sm border border-gray-200 dark:border-white/20 ${contentVisible ? 'animate-fade-up-reveal reveal-stagger-1' : 'opacity-0'
            }`}>
            <h3 className="text-xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500 dark:from-cyan-400 dark:to-purple-400">
              Fungsi Umum
            </h3>
            <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
              {device.function}
            </p>
            <Link
              to={`/device/${device.id}/components`}
              className="inline-flex items-center justify-center gap-2 mt-6 px-5 py-2.5 text-sm font-medium rounded-lg bg-blue-500 dark:bg-cyan-500 text-white hover:bg-blue-600 dark:hover:bg-cyan-600 transition-all hover:-translate-y-0.5"
            >
              Lihat Komponen
            </Link>
          </div>

          {/* Cara Kerja */}
          <div className={`p-6 rounded-xl bg-white/50 dark:bg-white/10 backdrop-blur-sm border border-gray-200 dark:border-white/20 ${contentVisible ? 'animate-fade-up-reveal reveal-stagger-2' : 'opacity-0'
            }`}>
            <h3 className="text-xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-blue-500 dark:from-purple-400 dark:to-blue-400">
              Cara Kerja
            </h3>
            <ol className="space-y-4">
              {device.how.map((h, i) => (
                <li key={i} className="flex gap-3 text-sm md:text-base text-gray-700 dark:text-gray-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-300 dark:bg-white/20 flex items-center justify-center text-xs font-bold text-gray-700 dark:text-gray-300">
                    {i + 1}
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <SectionDivider variant="gradient" />

        {/* CTA Section */}
        <div className="text-center py-8">
          <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100">Siap untuk Belajar?</h3>
          <Link
            to={`/device/${device.id}/flashcards`}
            className="inline-flex items-center gap-2 px-8 py-3 text-sm font-bold rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 dark:from-blue-400 dark:to-purple-400 text-white hover:shadow-lg transition-all hover:-translate-y-1"
          >
            Lihat Flashcard 📚
          </Link>
        </div>
      </div>
    </section>
  );
}
