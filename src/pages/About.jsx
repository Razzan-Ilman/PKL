import React from "react";
import AccentBlob from "../components/AccentBlob";
import SectionDivider from "../components/SectionDivider";
import useScrollReveal from "../hooks/useScrollReveal";

export default function About() {
  const [contentRef, contentVisible] = useScrollReveal({ threshold: 0.3 });

  return (
    <section className="max-w-4xl mx-auto px-6 mt-24 mb-20 relative">
      {/* Per-page subtle dotted pattern accent */}
      <AccentBlob position="bottom-right" size="lg" animationSpeed="slow" variant="default" />

      <div className="relative z-20">
        <h1 className="hero-gradient-light dark:hero-gradient-dark text-5xl md:text-6xl font-extrabold tracking-tight mb-8 text-center animate-fade-up-reveal">
          Tentang IoT Learning Platform
        </h1>

        <SectionDivider variant="gradient" />

        <div
          ref={contentRef}
          className={`bg-white/60 dark:bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/20 dark:border-white/10 ${
            contentVisible ? 'animate-fade-up-reveal' : 'opacity-0'
          }`}
        >
          <p className="text-base md:text-lg leading-relaxed mb-6 text-gray-700 dark:text-gray-300">
            Platform ini dirancang untuk membantu mahasiswa dan profesional
            memahami konsep‑konsep Internet of Things melalui visualisasi
            interaktif, flashcards, dan dashboard real‑time yang mendalam.
          </p>

          <p className="text-base md:text-lg leading-relaxed mb-8 text-gray-700 dark:text-gray-300">
            Kami menggabungkan desain anti‑flat modern, tema dual (pastel &
            space‑futuristic), animasi halus, dan interaksi proximity untuk
            pengalaman belajar yang menyenangkan dan produktif.
          </p>

          <SectionDivider variant="dotted" />

          <h2 className="text-2xl font-bold mt-8 mb-6 text-gray-800 dark:text-gray-100">Fitur Unggulan</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: '🎨', title: 'Dynamic Gradient', desc: 'Background beranimasi yang berubah setiap 30 detik' },
              { icon: '✨', title: 'Proximity Glow', desc: 'Kartu berkilau saat kursormu mendekat' },
              { icon: '🎯', title: 'Scroll Reveal', desc: 'Animasi fade-up saat konten muncul' },
              { icon: '🌙', title: 'Dark Mode', desc: 'Tema terang dan gelap yang sempurna untuk mata' },
            ].map((feature, i) => (
              <div
                key={i}
                className={`p-6 rounded-lg bg-white/30 dark:bg-white/5 border border-white/20 dark:border-white/10 ${
                  contentVisible ? 'animate-fade-up-reveal' : ''
                }`}
                style={{
                  animationDelay: contentVisible ? `${i * 100}ms` : '0ms',
                }}
              >
                <div className="text-3xl mb-2">{feature.icon}</div>
                <h3 className="font-bold text-lg text-gray-800 dark:text-gray-100 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
