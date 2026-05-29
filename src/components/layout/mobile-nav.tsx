"use client";

import { motion } from "framer-motion";
import {
  Home,
  BookOpen,
  BarChart3,
  Settings,
} from "lucide-react";

import { useState } from "react";

const navItems = [
  { name: "Dashboard", icon: Home },
  { name: "Courses", icon: BookOpen },
  { name: "Analytics", icon: BarChart3 },
  { name: "Settings", icon: Settings },
];

export default function MobileNav() {
  const [active, setActive] = useState("Dashboard");

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-black/90 backdrop-blur-xl md:hidden">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.name;

          return (
            <button
              key={item.name}
              onClick={() => setActive(item.name)}
              className="relative flex flex-col items-center rounded-xl px-3 py-2"
            >
              {isActive && (
                <motion.div
                  layoutId="mobile-highlight"
                  className="absolute inset-0 rounded-xl bg-cyan-500/10 border border-cyan-400/20"
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  }}
                />
              )}

              <Icon
                className={`relative z-10 h-5 w-5 ${
                  isActive
                    ? "text-cyan-400"
                    : "text-white/60"
                }`}
              />

              <span
                className={`relative z-10 mt-1 text-[10px] font-medium ${
                  isActive
                    ? "text-cyan-400"
                    : "text-white/60"
                }`}
              >
                {item.name}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}