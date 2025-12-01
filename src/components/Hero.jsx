// Hero.jsx – komponen hero utama dengan teks gradient dan CTA
import React from "react";
import { Link } from "react-router-dom";

export default function Hero() {
    return (
        <section className="text-center py-24 md:py-32 relative z-10 fade-slide">
            <h1 className="hero-gradient-light dark:hero-gradient-dark text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
                Belajar IoT dengan Cara Modern & Interaktif
            </h1>
            <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
                Platform edukasi IoT yang menggabungkan visualisasi real‑time, flashcards dinamis, dan desain anti‑flat premium.
            </p>
            <Link
                to="/flashcards"
                className="inline-block px-8 py-3 bg-gradient-to-r from-pastel-blue to-pastel-peach dark:from-space-indigo dark:to-neon-cyan text-white rounded-xl shadow-card-light dark:shadow-card-dark hover:scale-[1.02] transition-transform duration-300"
            >
                Mulai Eksplorasi
            </Link>
        </section>
    );
}
