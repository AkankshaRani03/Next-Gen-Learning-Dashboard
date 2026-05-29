"use client";

import { motion } from "framer-motion";

import { Course } from "@/types/course";

import HeroTile from "./hero-tile";
import CourseCard from "./course-card";
import ActivityTile from "./activity-tile";

interface DashboardGridProps {
  courses: Course[];
}

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20,
    },
  },
};

export default function DashboardGrid({
  courses,
}: DashboardGridProps) {
  return (
    <motion.div
      variants={container}
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 auto-rows-[240px]"
    >
      {/* Hero */}
      <motion.div
        variants={item}
        className="md:col-span-2 xl:col-span-2 xl:row-span-2"
      >
        <HeroTile />
      </motion.div>

      {/* Course cards */}
      {courses.map((course, index) => (
        <motion.div
          key={course.id}
          variants={item}
          className="h-full"
        >
          <CourseCard 
          course={course} 
          index={index}
          />
        </motion.div>
      ))}

      {/* Activity */}
      <motion.div
        variants={item}
        className="md:col-span-2 xl:col-span-2"
      >
        <ActivityTile />
      </motion.div>
    </motion.div>
  );
}