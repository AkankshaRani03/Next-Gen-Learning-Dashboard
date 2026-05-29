"use client";

import { motion } from "framer-motion";

import {
  BookOpen,
  Code2,
  FileCode2,
  Layers3,
  Database,
} from "lucide-react";

import { Course } from "@/types/course";

const iconMap = {
  Code2,
  FileCode2,
  Layers3,
  Database,
};

interface CourseCardProps {
  course: Course;
  index: number;
}

export default function CourseCard({
  course,
  index,
}: CourseCardProps) {
  const Icon =
    iconMap[course.icon_name as keyof typeof iconMap] || BookOpen;

  return (
    <motion.article
      whileHover={{
        scale: 1.02,
        boxShadow: "0 0 25px rgba(34,211,238,0.18)",
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="course-card relative overflow-hidden h-full rounded-3xl border border-white/10 bg-zinc-900 p-6 flex flex-col hover:border-cyan-500/40 transition-all duration-300"
    >
      <Icon className="relative z-10 mb-6 h-10 w-10 text-cyan-400" />

        {/* Grain texture */}
<div
  className="pointer-events-none absolute inset-0 z-0 opacity-[0.04]"
  style={{
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
  }}
/>

{/* Radial glow */}
<div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.08),_transparent_60%)]" />

{/* Hover glow */}
<div className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_center,_rgba(34,211,238,0.06),_transparent_70%)]" />
     <h3 className="relative z-10 mb-3 text-xl font-semibold text-white">
        {course.title}
      </h3>

      <p className="relative z-10 mb-8 text-cyan-400">
        {course.progress}% completed
      </p>

      <div className="relative z-10 mt-auto">
        <div className="h-3 overflow-hidden rounded-full bg-white/10">
          <div
            className="progress-bar h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
            style={{ width: `${course.progress}%` }}
          />
        </div>

        <div className="mt-3 flex justify-between text-xs text-white/60">
          <span>Progress</span>

          <span className="font-medium text-cyan-400">
            {course.progress}%
          </span>
        </div>
      </div>
    </motion.article>
  );
}