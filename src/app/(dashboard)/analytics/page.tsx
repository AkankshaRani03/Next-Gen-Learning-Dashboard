import Link from "next/link";
import {
  ArrowLeft,
  Clock3,
  Trophy,
  BookOpen,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";

const coursePerformance = [
  {
    title: "Advanced React Patterns",
    progress: 75,
  },
  {
    title: "TypeScript Mastery",
    progress: 62,
  },
  {
    title: "System Design Basics",
    progress: 48,
  },
  {
    title: "Database Engineering",
    progress: 89,
  },
];

const weeklyProgress = [4, 6, 3, 7, 5, 2, 6];

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function AnalyticsPage() {
  return (
    <>
     

      {/* Hero */}
      <section className="relative mt-6 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.12),_transparent_40%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.12),_transparent_40%)]" />

        <div className="relative z-10">
          <p className="text-sm uppercase tracking-widest text-white/40">
            Analytics
          </p>

          <h1 className="mt-3 text-5xl font-bold">
            Learning Performance
          </h1>

          <p className="mt-4 max-w-2xl text-white/60">
            Monitor your progress, consistency, and achievements
            across all active courses.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl border border-white/10 bg-zinc-900 p-6">
          <Clock3 className="mb-4 text-cyan-400" />
          <p className="text-white/50">Learning Hours</p>
          <h2 className="mt-2 text-3xl font-bold">274</h2>
        </div>

        <div className="rounded-3xl border border-white/10 bg-zinc-900 p-6">
          <TrendingUp className="mb-4 text-cyan-400" />
          <p className="text-white/50">Completion Rate</p>
          <h2 className="mt-2 text-3xl font-bold">68%</h2>
        </div>

        <div className="rounded-3xl border border-white/10 bg-zinc-900 p-6">
          <Trophy className="mb-4 text-cyan-400" />
          <p className="text-white/50">Learning Streak</p>
          <h2 className="mt-2 text-3xl font-bold">12 Days</h2>
        </div>

        <div className="rounded-3xl border border-white/10 bg-zinc-900 p-6">
          <CheckCircle2 className="mb-4 text-cyan-400" />
          <p className="text-white/50">Lessons Completed</p>
          <h2 className="mt-2 text-3xl font-bold">65</h2>
        </div>
      </section>

      {/* Main Analytics Grid */}
      <section className="mt-8 grid gap-6 xl:grid-cols-3">
        {/* Weekly Progress */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 p-6 xl:col-span-2">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(34,211,238,0.08),_transparent_60%)]" />

          <div className="relative z-10">
            <p className="text-sm uppercase tracking-widest text-white/40">
              Weekly Progress
            </p>

            <h2 className="mt-2 text-2xl font-semibold">
              Study Activity
            </h2>

            <div className="mt-10 flex h-64 items-end justify-between gap-4">
              {weeklyProgress.map((value, index) => (
                <div
                  key={index}
                  className="flex flex-1 flex-col items-center"
                >
                  <div
                    className="w-full rounded-t-xl bg-gradient-to-t from-cyan-500 to-cyan-300"
                    style={{
                      height: `${value * 30}px`,
                    }}
                  />

                  <span className="mt-3 text-xs text-white/50">
                    {days[index]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Insights */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 p-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.08),_transparent_60%)]" />

          <div className="relative z-10">
            <p className="text-sm uppercase tracking-widest text-white/40">
              Insights
            </p>

            <h2 className="mt-2 text-2xl font-semibold">
              Learning Insights
            </h2>

            <div className="mt-8 space-y-6">
              <div>
                <p className="text-white/40">
                  Most Active Day
                </p>
                <p className="mt-1 text-lg font-medium">
                  Thursday
                </p>
              </div>

              <div>
                <p className="text-white/40">
                  Strongest Subject
                </p>
                <p className="mt-1 text-lg font-medium">
                  Database Engineering
                </p>
              </div>

              <div>
                <p className="text-white/40">
                  Next Milestone
                </p>
                <p className="mt-1 text-lg font-medium">
                  Complete React Course
                </p>
              </div>

              <div>
                <p className="text-white/40">
                  Estimated Completion
                </p>
                <p className="mt-1 text-lg font-medium">
                  7 Days
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Grid */}
      <section className="mt-6 grid gap-6 xl:grid-cols-3">
        {/* Course Performance */}
        <div className="rounded-3xl border border-white/10 bg-zinc-900 p-6 xl:col-span-2">
          <p className="text-sm uppercase tracking-widest text-white/40">
            Course Performance
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            Progress Overview
          </h2>

          <div className="mt-8 space-y-6">
            {coursePerformance.map((course) => (
              <div key={course.title}>
                <div className="mb-2 flex justify-between">
                  <span>{course.title}</span>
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
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 p-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(249,115,22,0.08),_transparent_60%)]" />

          <div className="relative z-10">
            <p className="text-sm uppercase tracking-widest text-white/40">
              Achievements
            </p>

            <h2 className="mt-2 text-2xl font-semibold">
              Recent Badges
            </h2>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-white/10 p-4">
                🏆 12 Day Learning Streak
              </div>

              <div className="rounded-2xl border border-white/10 p-4">
                ⭐ 65 Lessons Completed
              </div>

              <div className="rounded-2xl border border-white/10 p-4">
                🚀 React Expert Badge
              </div>

              <div className="rounded-2xl border border-white/10 p-4">
                💎 TypeScript Specialist
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}