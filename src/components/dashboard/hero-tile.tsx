import { Flame, BookMarked } from "lucide-react";

export default function HeroTile() {
  return (
    <section className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-8 shadow-2xl">
      
      {/* Grain texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Cyan glow */}
      <div className="pointer-events-none absolute -left-20 -top-10 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-10 -right-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          <div className="flex items-center gap-2">
            <BookMarked className="h-4 w-4 text-white/30" />

            <p className="text-sm uppercase tracking-widest text-white/40">
              Student Dashboard
            </p>
          </div>

          <h1 className="mt-4 text-4xl font-bold text-white md:text-5xl">
            Welcome back, Akanksha 👋
          </h1>

          <p className="mt-4 text-base text-white/50">
            Ready to continue your learning journey?
          </p>
        </div>

        <div className="mt-6 flex w-fit items-center gap-2 rounded-2xl border border-orange-500/20 bg-orange-500/10 px-4 py-3">
          <Flame className="h-5 w-5 text-orange-400" />

          <span className="text-sm font-medium text-orange-200">
            12 day streak
          </span>
        </div>
      </div>
    </section>
  );
}