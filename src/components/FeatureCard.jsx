// FeatureCard.jsx – kartu fitur sederhana dengan ikon dan deskripsi
import React from "react";

export default function FeatureCard({ icon, title, description }) {
    return (
        <div className="bg-white/60 dark:bg-white/5 backdrop-blur-lg rounded-2xl p-6 md:p-8 shadow-card-light dark:shadow-card-dark text-center hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300">
            <div className="text-4xl mb-4">{icon}</div>
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">{description}</p>
        </div>
    );
}
