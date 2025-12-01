// StatsCard.jsx – kartu statistik dengan angka animasi sederhana
import React, { useEffect, useState } from "react";

export default function StatsCard({ title, value, suffix = "" }) {
    const [display, setDisplay] = useState(0);

    useEffect(() => {
        let start = 0;
        const end = Number(value);
        const duration = 1200; // ms
        const stepTime = Math.abs(Math.floor(duration / end));
        const timer = setInterval(() => {
            start += 1;
            setDisplay(start);
            if (start >= end) clearInterval(timer);
        }, stepTime);
        return () => clearInterval(timer);
    }, [value]);

    return (
        <div className="bg-white/60 dark:bg-white/5 backdrop-blur-lg rounded-2xl p-6 md:p-8 shadow-card-light dark:shadow-card-dark text-center">
            <h3 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                {display}{suffix}
            </h3>
            <p className="text-base text-gray-600 dark:text-gray-400">{title}</p>
        </div>
    );
}
