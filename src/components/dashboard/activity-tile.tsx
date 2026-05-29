"use client";

import React from "react";
import { motion } from "framer-motion";

const activityData = Array.from({ length: 35 }, (_, i) => {
  if (i % 7 === 0) return 3;
  if (i % 5 === 0) return 2;
  if (i % 3 === 0) return 1;
  return 0;
});

const intensityStyle = (level: number): React.CSSProperties => {
  switch (level) {
    case 3:
      return { backgroundColor: "rgba(34, 211, 238, 1)" };
    case 2:
      return { backgroundColor: "rgba(34, 211, 238, 0.5)" };
    case 1:
      return { backgroundColor: "rgba(34, 211, 238, 0.2)" };
    default:
      return { backgroundColor: "rgba(255, 255, 255, 0.1)" };
  }
};

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function ActivityTile() {
  return (
    <motion.section
      whileHover={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative h-full overflow-hidden rounded-3xl border border-white/10 hover:border-cyan-500/30 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-6 shadow-xl transition-colors duration-300"
    >
      {/* Grain texture */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />

      {/* Radial gradient */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(34,211,238,0.06),_transparent_60%)]" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-white/40">
              Activity
            </p>
            <h2 className="mt-1 text-xl font-semibold text-white">
              Learning Activity
            </h2>
            <p className="mt-1 text-sm text-white/50">
              Your contributions this month
            </p>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-2 text-xs text-white/30">
            <span>Less</span>
            <div className="flex gap-1">
              {[0, 1, 2, 3].map((l) => (
                <div
                  key={l}
                  className="h-3 w-3 rounded-sm"
                  style={intensityStyle(l)}
                />
              ))}
            </div>
            <span>More</span>
          </div>
        </div>

        {/* Day labels */}
        <div className="mt-4 grid grid-cols-7 gap-2 px-1">
          {days.map((d) => (
            <span
              key={d}
              className="text-center text-[10px] text-white/30 font-medium"
            >
              {d}
            </span>
          ))}
        </div>

        {/* Activity grid */}
        <div className="mt-2 grid grid-cols-7 gap-1.5 overflow-hidden" style={{ maxHeight: "80px" }}>
          {activityData.map((level, index) => (
            <motion.div
  key={index}
  whileHover={{ scale: 1.3 }}
  transition={{
    type: "spring",
    stiffness: 300,
    damping: 20,
  }}
  className="h-6 rounded-md cursor-pointer"
  style={intensityStyle(level)}
/>
          ))}
        </div>
      </div>
    </motion.section>
  );
}