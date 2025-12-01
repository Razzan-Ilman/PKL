import React from "react";
import { Link } from "react-router-dom";
import AccentBlob from "../components/AccentBlob";
import SectionDivider from "../components/SectionDivider";
import useScrollReveal from "../hooks/useScrollReveal";

export default function Landing() {
  const [featuresRef, featuresVisible] = useScrollReveal({ threshold: 0.2 });
  const [statsRef, statsVisible] = useScrollReveal({ threshold: 0.2 });

  return (
    <div className="min-h-screen flex flex-col relative bg-ocean-bg">
      {/* Accent Blobs */}
      <AccentBlob position="top-left" size="xl" animationSpeed="slow" variant="aurora" />
      <AccentBlob position="top-right" size="lg" animationSpeed="medium" variant="mesh" />
      <AccentBlob position="bottom-left" size="lg" animationSpeed="fast" variant="default" />

      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-6 py-20 relative z-20 bg-ocean-bg">
        <div className="max-w-3xl mx-auto text-center">
          {/* Main Heading */}
          <div className="mb-8 space-y-4">
            <h1 className="text-6xl md:text-7xl font-black leading-tight text-ocean-dark animate-fade-in-scale">
              IWK Learning Hub
            </h1>
            <p className="text-xl md:text-2xl text-ocean-dark font-semibold animate-fade-up-reveal reveal-stagger-1">
              Explore IoT Components & Technologies
            </p>
          </div>

          {/* Subtitle */}
          <p className="text-base md:text-lg text-ocean-dark/80 mb-8 max-w-xl mx-auto leading-relaxed animate-fade-up-reveal reveal-stagger-2">
            Pelajari cara kerja komponen IoT melalui platform interaktif dengan desain modern dan pengalaman pengguna yang luar biasa.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-up-reveal reveal-stagger-3">
            <Link
              to="/learning"
              className="px-8 py-4 rounded-xl font-bold text-lg text-white bg-ocean-accent hover:bg-ocean-primary shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              Mulai Belajar
            </Link>
            <Link
              to="/about"
              className="px-8 py-4 rounded-xl font-bold text-lg text-ocean-dark bg-white/70 border border-ocean-primary/30 hover:bg-ocean-primary/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              Tentang Kami
            </Link>
          </div>

          {/* Features Grid */}
          <div
            ref={featuresRef}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20"
          >
            {[
              {
                icon: '⚙️',
                title: 'Komponen Nyata',
                desc: 'Pelajari 20+ komponen IoT aktual'
              },
              {
                icon: '🎓',
                title: 'Interaktif',
                desc: 'Flip cards untuk pembelajaran cepat'
              },
              {
                icon: '✨',
                title: 'Modern Design',
                desc: 'UI dengan gradient layer modern'
              }
            ].map((feature, i) => (
              <div 
                key={i}
                className={`p-6 rounded-2xl bg-white/40 dark:bg-slate-800/40 border border-white/20 dark:border-white/10 backdrop-blur-sm hover:shadow-lg transition-all duration-300 proximity-glow ${
                  featuresVisible ? 'animate-fade-up-reveal' : ''
                }`}
                style={{
                  animationDelay: featuresVisible ? `${i * 100}ms` : '0ms',
                }}
              >
                <div className="text-4xl mb-3">{feature.icon}</div>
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
      </section>

      <SectionDivider variant="gradient" />

      {/* Stats Section */}
      <section className="py-16 px-6 relative z-20">
        <div className="max-w-4xl mx-auto">
          <div
            ref={statsRef}
            className="grid grid-cols-1 sm:grid-cols-4 gap-6 text-center"
          >
            {[
              { number: '6+', label: 'Proyek IoT' },
              { number: '20+', label: 'Komponen' },
              { number: '100%', label: 'Gratis' },
              { number: '∞', label: 'Pembelajaran' }
            ].map((stat, i) => (
              <div
                key={i}
                className={statsVisible ? 'animate-fade-up-reveal' : ''}
                style={{
                  animationDelay: statsVisible ? `${i * 100}ms` : '0ms',
                }}
              >
                <div className="text-3xl font-black bg-gradient-to-r from-blue-500 to-purple-500 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-2 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
