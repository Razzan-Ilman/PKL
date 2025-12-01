import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { deviceComponents } from '../data/deviceComponents';
import {
    Droplets, Waves, Cpu, Lightbulb, BatteryCharging,
    Scan, CreditCard, Volume2, ToggleRight, Lamp,
    SwitchCamera, Thermometer, Wind, Sun, Monitor,
    Move, Box, Cable, ArrowLeft, Zap
} from 'lucide-react';

// Icon mapping untuk setiap komponen
const iconMap = {
    'droplets': Droplets,
    'waves': Waves,
    'cpu': Cpu,
    'lightbulb': Lightbulb,
    'battery-charging': BatteryCharging,
    'scan': Scan,
    'credit-card': CreditCard,
    'volume-2': Volume2,
    'toggle-right': ToggleRight,
    'lamp': Lamp,
    'switch-camera': SwitchCamera,
    'thermometer': Thermometer,
    'wind': Wind,
    'sun': Sun,
    'monitor': Monitor,
    'move': Move,
    'box': Box,
    'cable': Cable,
    'zap': Zap
};

// Kategori color mapping untuk badge
const categoryColors = {
    'sensor': {
        light: 'bg-ocean-bg text-ocean-dark',
        dark: 'bg-ocean-primary text-ocean-dark border border-ocean-accent/40'
    },
    'actuator': {
        light: 'bg-ocean-bg text-ocean-dark',
        dark: 'bg-ocean-primary text-ocean-dark border border-ocean-accent/40'
    },
    'controller': {
        light: 'bg-ocean-bg text-ocean-dark',
        dark: 'bg-ocean-primary text-ocean-dark border border-ocean-accent/40'
    },
    'indicator': {
        light: 'bg-ocean-bg text-ocean-dark',
        dark: 'bg-ocean-primary text-ocean-dark border border-ocean-accent/40'
    },
    'power': {
        light: 'bg-ocean-bg text-ocean-dark',
        dark: 'bg-ocean-primary text-ocean-dark border border-ocean-accent/40'
    },
    'media': {
        light: 'bg-ocean-bg text-ocean-dark',
        dark: 'bg-ocean-primary text-ocean-dark border border-ocean-accent/40'
    },
    'load': {
        light: 'bg-ocean-bg text-ocean-dark',
        dark: 'bg-ocean-primary text-ocean-dark border border-ocean-accent/40'
    },
    'control': {
        light: 'bg-ocean-bg text-ocean-dark',
        dark: 'bg-ocean-primary text-ocean-dark border border-ocean-accent/40'
    },
    'display': {
        light: 'bg-ocean-bg text-ocean-dark',
        dark: 'bg-ocean-primary text-ocean-dark border border-ocean-accent/40'
    },
    'mechanical': {
        light: 'bg-ocean-bg text-ocean-dark',
        dark: 'bg-ocean-primary text-ocean-dark border border-ocean-accent/40'
    }
};

// Card gradient per device (unik untuk setiap device)
const deviceCardGradients = {
    'smart-watering': {
        light: 'bg-ocean-bg',
        dark: 'bg-ocean-primary',
        hoverLight: 'hover:shadow-lg',
        hoverDark: 'dark:hover:shadow-lg',
        border: 'border border-ocean-accent/40'
    },
    'smartcard-saga': {
        light: 'bg-ocean-bg',
        dark: 'bg-ocean-primary',
        hoverLight: 'hover:shadow-lg',
        hoverDark: 'dark:hover:shadow-lg',
        border: 'border border-ocean-accent/40'
    },
    'home-automation': {
        light: 'bg-ocean-bg',
        dark: 'bg-ocean-primary',
        hoverLight: 'hover:shadow-lg',
        hoverDark: 'dark:hover:shadow-lg',
        border: 'border border-ocean-accent/40'
    },
    'environment-sensor': {
        light: 'bg-ocean-bg',
        dark: 'bg-ocean-primary',
        hoverLight: 'hover:shadow-lg',
        hoverDark: 'dark:hover:shadow-lg',
        border: 'border border-ocean-accent/40'
    },
    'center-of-gravity': {
        light: 'bg-ocean-bg',
        dark: 'bg-ocean-primary',
        hoverLight: 'hover:shadow-lg',
        hoverDark: 'dark:hover:shadow-lg',
        border: 'border border-ocean-accent/40'
    }
};

function ComponentCard({ component, deviceId }) {
    const IconComponent = iconMap[component.icon] || Cpu;
    const gradient = deviceCardGradients[deviceId] || deviceCardGradients['smart-watering'];

    return (
        <div
            className={`
        group relative p-6 rounded-2xl min-h-[200px]
        ${gradient.light} dark:${gradient.dark}
        ${gradient.border}
        ${gradient.hoverLight} ${gradient.hoverDark}
        shadow-lg
        transition-all duration-300 ease-out
        hover:-translate-y-1
        backdrop-blur-sm
      `}
        >
            {/* Icon dengan background gradient */}
            <div className="flex items-start gap-4 mb-4">
                <div className={`
          p-3 rounded-xl 
          bg-gradient-to-br from-white/80 to-white/40
          dark:from-white/10 dark:to-white/5
          border border-white/50 dark:border-white/10
          shadow-sm
          group-hover:scale-110 transition-transform duration-300
        `}>
                    <IconComponent className="w-6 h-6 text-ocean-dark" />
                </div>

                <div className="flex-1">
                    <h3 className="text-lg font-bold tracking-tight text-ocean-dark mb-2">
                        {component.name}
                    </h3>

                    {/* Category badge */}
                    <span className={`
            inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wide
            ${categoryColors[component.category]?.light || categoryColors.sensor.light}
            dark:${categoryColors[component.category]?.dark || categoryColors.sensor.dark}
          `}>
                        {component.category}
                    </span>
                </div>
            </div>

            {/* Description */}
            <p className="text-sm leading-relaxed text-ocean-dark/80">
                {component.description}
            </p>

            {/* Subtle gradient overlay pada hover */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </div>
    );
}

export default function DeviceComponents() {
    const { id } = useParams();
    const deviceData = deviceComponents[id];

    if (!deviceData) {
        return (
            <div className="max-w-4xl mx-auto px-6 py-20 text-center">
                <h2 className="text-2xl font-bold text-ocean-dark mb-4">
                    Device tidak ditemukan
                </h2>
                <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 text-ocean-accent hover:underline"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Kembali ke Dashboard
                </Link>
            </div>
        );
    }

    return (
            <div className="max-w-7xl mx-auto px-6 py-12 bg-ocean-bg rounded-2xl">
            {/* Header Section */}
            <div className="mb-12">
                <Link
                    to={`/device/${id}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-ocean-dark/80 hover:text-ocean-dark transition-colors mb-6 group"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Kembali ke Detail Device
                </Link>

                <div className="space-y-3">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-ocean-dark">
                        Komponen {deviceData.name}
                    </h1>
                    <p className="text-lg text-ocean-dark/80 max-w-3xl leading-relaxed">
                        Berikut adalah komponen-komponen utama yang digunakan dalam sistem <span className="font-semibold text-gray-800 dark:text-gray-200">{deviceData.name}</span>,
                        beserta fungsi dan cara kerjanya secara detail.
                    </p>
                </div>
            </div>

            {/* Components Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {deviceData.components.map((component) => (
                    <ComponentCard
                        key={component.id}
                        component={component}
                        deviceId={deviceData.id}
                    />
                ))}
            </div>

            {/* Bottom Navigation */}
            <div className="mt-16 pt-8 border-t border-ocean-primary/40">
                <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                    <Link
                        to={`/device/${id}`}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-ocean-primary text-ocean-dark font-semibold hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 border border-ocean-accent/40"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Detail Device
                    </Link>

                    <Link
                        to={`/device/${id}/flashcards`}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-ocean-accent text-white font-semibold hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                    >
                        Belajar dengan Flashcards
                        <Zap className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </div>
    );
}
