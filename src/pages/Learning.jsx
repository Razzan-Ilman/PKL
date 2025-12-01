import React from "react";
import { devices } from "../data/devices";
import DeviceCard from "../components/DeviceCard";
import AccentBlob from "../components/AccentBlob";
import SectionDivider from "../components/SectionDivider";
import useScrollReveal from "../hooks/useScrollReveal";

export default function Learning() {
  const [headerRef, headerVisible] = useScrollReveal();
  const [gridRef, gridVisible] = useScrollReveal({ threshold: 0.1 });

  return (
    <section className="py-16 md:py-20 relative">
      {/* Accent Blobs */}
      <AccentBlob position="top-right" size="lg" animationSpeed="slow" variant="mesh" />
      <AccentBlob position="bottom-left" size="xl" animationSpeed="medium" variant="aurora" />

      <div className="relative z-20">
        <div ref={headerRef} className="max-w-4xl mx-auto text-center mb-12">
          <h1 className={`text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent ${
            headerVisible ? 'animate-fade-up-reveal' : 'opacity-0'
          }`}>
            IoT Learning
          </h1>
          <p className={`mt-3 text-sm md:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto ${
            headerVisible ? 'animate-fade-up-reveal reveal-stagger-1' : 'opacity-0'
          }`}>
            Pelajari komponen dan cara kerja alat-alat IoT secara ringkas dan interaktif. Pilih proyek untuk melihat detail komponen.
          </p>
        </div>

        <SectionDivider variant="gradient" />

        <div ref={gridRef} className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 px-6 relative z-30">
          {devices.map((d, i) => (
            <div
              key={d.id}
              className={`${gridVisible ? 'animate-fade-up-reveal' : 'opacity-0 transform translate-y-5'}`}
              style={{
                animationDelay: gridVisible ? `${i * 50}ms` : '0ms',
              }}
            >
              <DeviceCard device={d} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
