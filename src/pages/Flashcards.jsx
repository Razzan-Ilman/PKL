import React from "react";
import FlipCard from "../components/FlipCard";
import AccentBlob from "../components/AccentBlob";
import SectionDivider from "../components/SectionDivider";
import useScrollReveal from "../hooks/useScrollReveal";

export default function Flashcards() {
  const [titleRef, titleVisible] = useScrollReveal();

  const cards = [
    {
      id: 1,
      title: "Apa itu IoT?",
      icon: "🌐",
      desc: "Internet of Things – jaringan perangkat fisik yang terhubung ke internet dan dapat berkomunikasi satu sama lain untuk mengumpulkan dan berbagi data secara real-time.",
    },
    {
      id: 2,
      title: "MQTT Protocol",
      icon: "📡",
      desc: "Protokol messaging ringan berbasis publish-subscribe yang ideal untuk komunikasi mesin-ke-mesin dengan bandwidth terbatas, latensi rendah, dan reliabilitas tinggi.",
    },
    {
      id: 3,
      title: "Sensor",
      icon: "📊",
      desc: "Perangkat elektronik yang mendeteksi perubahan lingkungan fisik seperti suhu, kelembaban, cahaya, atau tekanan dan mengonversinya menjadi sinyal digital.",
    },
    {
      id: 4,
      title: "Aktuator",
      icon: "⚙️",
      desc: "Komponen mekanis yang menerima sinyal kontrol dan melakukan tindakan fisik seperti menggerakkan motor, menyalakan LED, atau mengontrol valve sesuai perintah.",
    },
    {
      id: 5,
      title: "Microcontroller",
      icon: "🖥️",
      desc: "Komputer kecil yang programmable untuk mengontrol perangkat IoT, memproses data sensor real-time, dan mengirim perintah ke aktuator secara otomatis dan efisien.",
    },
    {
      id: 6,
      title: "Cloud Computing",
      icon: "☁️",
      desc: "Infrastruktur server online untuk menyimpan, memproses, dan menganalisis data IoT dalam skala besar dengan keamanan tinggi, redundansi, dan uptime terjamin.",
    },
  ];

  return (
    <section className="py-16 md:py-20 relative">
      {/* Per-page pastel blob accents */}
      <AccentBlob position="top-left" size="lg" animationSpeed="fast" variant="aurora" />
      <AccentBlob position="bottom-right" size="lg" animationSpeed="medium" variant="mesh" />
      <AccentBlob position="center" size="md" animationSpeed="slow" variant="default" />

      <div className="relative z-20">
        <div ref={titleRef} className="max-w-4xl mx-auto text-center mb-8">
          <h1 className={`text-5xl md:text-6xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent ${
            titleVisible ? 'animate-fade-up-reveal' : 'opacity-0'
          }`}>
            Flashcards
          </h1>
          <p className={`text-base md:text-lg text-gray-600 dark:text-gray-400 ${
            titleVisible ? 'animate-fade-up-reveal reveal-stagger-1' : 'opacity-0'
          }`}>
            Belajar konsep IoT dengan kartu interaktif
          </p>
        </div>

        <SectionDivider variant="gradient" />

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 relative z-30">
          {cards.map((c, i) => (
            <div
              key={c.id}
              className={`h-80 animate-fade-up-reveal`}
              style={{
                animationDelay: `${i * 60}ms`,
              }}
            >
              <FlipCard item={c} />
            </div>
          ))}
        </div>

        <SectionDivider variant="dotted" />

        {/* Info section */}
        <div className="max-w-2xl mx-auto text-center mt-12 px-6">
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400">
            💡 Arahkan kursormu ke kartu untuk membaliknya dan lihat jawaban
          </p>
        </div>
      </div>
    </section>
  );
}
