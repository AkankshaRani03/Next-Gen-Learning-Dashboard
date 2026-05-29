import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Clock3,
  Trophy,
  Code2,
  FileCode2,
  Layers3,
  Database,
} from "lucide-react";

const courses = [
  {
    title: "Advanced React Patterns",
    category: "Frontend Development",
    progress: 75,
    lessons: "18 / 24 Lessons",
    icon: Code2,
  },
  {
    title: "TypeScript Mastery",
    category: "Programming",
    progress: 62,
    lessons: "15 / 24 Lessons",
    icon: FileCode2,
  },
  {
    title: "System Design Basics",
    category: "Architecture",
    progress: 48,
    lessons: "10 / 21 Lessons",
    icon: Layers3,
  },
  {
    title: "Database Engineering",
    category: "Backend",
    progress: 89,
    lessons: "22 / 25 Lessons",
    icon: Database,
  },
];

export default function CoursesPage() {
  return (
    <>
      

      {/* Hero */}
      <section className="relative mt-6 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.12),_transparent_40%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.12),_transparent_40%)]" />

        <div className="relative z-10">
          <p className="text-sm uppercase tracking-widest text-white/40">
            Courses
          </p>

          <h1 className="mt-3 text-5xl font-bold">
            My Learning Journey
          </h1>

          <p className="mt-4 max-w-2xl text-white/60">
            Track progress, continue learning, and achieve your goals.
          </p>
        </div>
      </section>

      {/* Stats */}
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-white/10 bg-zinc-900 p-6">
          <BookOpen className="mb-4 text-cyan-400" size={28} />
          <p className="text-white/50">Active Courses</p>
          <h2 className="mt-2 text-3xl font-bold">4</h2>
        </div>

        <div className="rounded-3xl border border-white/10 bg-zinc-900 p-6">
          <Clock3 className="mb-4 text-cyan-400" size={28} />
          <p className="text-white/50">Hours Learned</p>
          <h2 className="mt-2 text-3xl font-bold">274</h2>
        </div>

        <div className="rounded-3xl border border-white/10 bg-zinc-900 p-6">
          <Trophy className="mb-4 text-cyan-400" size={28} />
          <p className="text-white/50">Learning Streak</p>
          <h2 className="mt-2 text-3xl font-bold">12 Days</h2>
        </div>
      </div>

      {/* Course Cards */}
      <section className="mt-8 grid gap-6 md:grid-cols-2">
        {courses.map((course) => {
          const Icon = course.icon;

          return (
            <article
              key={course.title}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 p-6 transition-all duration-300 hover:border-cyan-500/40 hover:shadow-[0_0_25px_rgba(34,211,238,0.12)]"
            >
              {/* Grain */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.04]"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
                }}
              />

              {/* Cyan glow */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.08),_transparent_60%)]" />

              <div className="relative z-10">
                <Icon className="mb-6 h-12 w-12 text-cyan-400" />

                <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-300">
                  {course.category}
                </span>

                <h3 className="mt-5 text-2xl font-semibold text-white">
                  {course.title}
                </h3>

                <p className="mt-3 text-white/50">
                  {course.lessons}
                </p>

                <div className="mt-6">
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-white/60">Progress</span>
                    <span className="text-cyan-400">
                      {course.progress}%
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                      style={{
                        width: `${course.progress}%`,
                      }}
                    />
                  </div>
                </div>

                <button className="mt-6 rounded-xl bg-cyan-500/10 px-4 py-2 text-cyan-300 transition hover:bg-cyan-500/20">
                  Continue Learning →
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {/* Achievement Tile */}
      <section className="relative mt-8 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(34,211,238,0.08),_transparent_50%)]" />

        <div className="relative z-10">
          <p className="text-sm uppercase tracking-widest text-white/40">
            Latest Achievement
          </p>

          <h2 className="mt-4 text-3xl font-bold">
            TypeScript Generics Mastered 🎉
          </h2>

          <p className="mt-3 text-white/60">
            Completed advanced TypeScript concepts and earned
            +120 XP.
          </p>
        </div>
      </section>
    </>
  );
}