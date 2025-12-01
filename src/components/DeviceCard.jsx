import React from "react";
import { Link } from "react-router-dom";
import useProximityGlow from "../hooks/useProximityGlow";
import Tooltip from "./Tooltip";

export default function DeviceCard({ device }) {
  const glowRef = useProximityGlow(400);

  return (
    <Link 
      ref={glowRef}
      to={`/device/${device.id}`}
      className="group relative rounded-2xl overflow-hidden backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-ocean-primary/30 hover:border-ocean-primary/60 proximity-glow z-20 bg-ocean-bg/80"
      style={{ backdropFilter: 'blur(8px)' }}
    >
      {/* Dark mode background */}
      <div className="dark:block hidden absolute inset-0 dark:bg-slate-950/40 dark:backdrop-blur-sm pointer-events-none" />
      <div className="p-5 flex flex-col gap-3 h-full relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <h3 className="font-bold text-base text-ocean-dark line-clamp-2 group-hover:text-ocean-accent transition-colors">
              {device.title}
            </h3>
          </div>
          <Tooltip content="Komponen IoT" delay={200}>
            <div className="w-8 h-8 rounded-lg bg-ocean-primary flex items-center justify-center flex-shrink-0 text-lg cursor-help">
              ⚙️
            </div>
          </Tooltip>
        </div>
        {/* Brief */}
        <p className="text-xs text-ocean-dark/80 line-clamp-2 flex-1">
          {device.brief}
        </p>
        {/* Footer - Component count */}
        <div className="flex items-center gap-2 text-xs text-ocean-dark/60">
          <Tooltip content={`${device.components?.length || 0} komponen tersedia`} delay={150}>
            <span className="flex items-center gap-1 cursor-help">📦 {device.components?.length || 0}</span>
          </Tooltip>
        </div>
        {/* CTA */}
        <div className="pt-2 border-t border-ocean-primary/30">
          <button className="text-xs font-semibold text-white bg-ocean-accent px-3 py-1 rounded-lg hover:bg-ocean-primary transition-colors">
            Pelajari → 
          </button>
        </div>
      </div>
    </Link>
  );
}
