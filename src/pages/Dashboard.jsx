import React from "react";
import { devices } from "../data/devices";
import DeviceCard from "../components/DeviceCard";
import Hero from "../components/Hero";
import StatsCard from "../components/StatsCard";
import FeatureCard from "../components/FeatureCard";

export default function Dashboard() {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-bold mb-4" style={{ background: 'linear-gradient(90deg,#BFD7ED,#D8CFF9,#C7F0BD)', WebkitBackgroundClip: 'text', color: 'transparent' }}>IoT Learning</h1>
        <p className="mt-3 text-sm md:text-base text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">Pelajari komponen dan cara kerja alat-alat IoT secara ringkas dan interaktif.</p>
      </div>
      <div className="max-w-7xl mx-auto px-6">
        {/* Hero Section */}
        <Hero />
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 my-12">
          <StatsCard title="Perangkat" value={12} />
          <StatsCard title="Flashcards" value={34} />
          <StatsCard title="Pengguna" value={128} suffix="+" />
        </div>
        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <FeatureCard icon="⚡" title="Realtime" description="Data sensor langsung ditampilkan di dashboard." />
          <FeatureCard icon="📚" title="Flashcards" description="Belajar konsep IoT dengan kartu interaktif." />
          <FeatureCard icon="🛠️" title="Modular" description="Komponen dapat dipasang dan dikembangkan." />
        </div>
        {/* Device Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {devices.map(d => <DeviceCard device={d} key={d.id} />)}
        </div>
      </div>
    </section>
  );
}
