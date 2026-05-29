import Link from "next/link";
import {
  ArrowLeft,
  User,
  Bell,
  Shield,
  BookOpen,
  Trophy,
  Clock3,
  Target,
  Activity,
} from "lucide-react";

export default function SettingsPage() {
  return (
    <>
      

      {/* Hero */}
      <section className="relative mt-6 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.12),_transparent_40%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.12),_transparent_40%)]" />

        <div className="relative z-10">
          <p className="text-sm uppercase tracking-widest text-white/40">
            Settings
          </p>

          <h1 className="mt-3 text-5xl font-bold">
            Manage Your Account
          </h1>

          <p className="mt-4 max-w-2xl text-white/60">
            Customize your learning experience, preferences,
            notifications, and track your progress.
          </p>
        </div>
      </section>

      {/* Top Bento */}
      <section className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Profile */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 p-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.08),_transparent_60%)]" />

          <div className="relative z-10">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10">
                <User className="text-cyan-400" size={30} />
              </div>

              <div>
                <h2 className="text-2xl font-semibold">
                  Akanksha
                </h2>

                <p className="text-white/50">
                  Level 12 Learner
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <MiniStat label="Courses" value="4" />
              <MiniStat label="Hours" value="274" />
              <MiniStat label="Streak" value="12" />
              <MiniStat label="Badges" value="12" />
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="rounded-3xl border border-white/10 bg-zinc-900 p-6">
          <Bell className="mb-4 text-cyan-400" />

          <h2 className="text-2xl font-semibold">
            Preferences
          </h2>

          <div className="mt-6 space-y-5">
            <SettingRow
              label="Daily Reminders"
              value="Enabled"
            />
            <SettingRow
              label="Email Updates"
              value="Enabled"
            />
            <SettingRow
              label="Weekly Reports"
              value="Enabled"
            />
            <SettingRow
              label="Dark Theme"
              value="Active"
            />
          </div>
        </div>

        {/* Security */}
        <div className="rounded-3xl border border-white/10 bg-zinc-900 p-6">
          <Shield className="mb-4 text-cyan-400" />

          <h2 className="text-2xl font-semibold">
            Security
          </h2>

          <div className="mt-6 space-y-3">
            <SecurityButton text="Change Password" />
            <SecurityButton text="Enable 2FA" />
            <SecurityButton text="Manage Sessions" />
          </div>
        </div>
      </section>

      {/* Middle Bento */}
      <section className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Goals */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 p-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(249,115,22,0.08),_transparent_60%)]" />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <Target className="text-cyan-400" />
              <h2 className="text-2xl font-semibold">
                Learning Goals
              </h2>
            </div>

            <div className="mt-8">
              <div className="flex justify-between text-sm">
                <span>Weekly Goal</span>
                <span>18 / 20 Hours</span>
              </div>

              <div className="mt-3 h-4 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                  style={{ width: "90%" }}
                />
              </div>

              <p className="mt-4 text-cyan-400">
                90% Completed
              </p>
            </div>
          </div>
        </div>

        {/* Activity */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 p-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.08),_transparent_60%)]" />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <Activity className="text-cyan-400" />

              <h2 className="text-2xl font-semibold">
                Recent Activity
              </h2>
            </div>

            <div className="mt-6 space-y-4">
              <ActivityItem text="Completed React Hooks Module" />
              <ActivityItem text="Finished TypeScript Basics" />
              <ActivityItem text="Earned React Badge" />
              <ActivityItem text="12 Day Learning Streak" />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Stats */}
      <section className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          icon={<BookOpen />}
          title="Active Courses"
          value="4"
        />

        <SummaryCard
          icon={<Clock3 />}
          title="Learning Hours"
          value="274"
        />

        <SummaryCard
          icon={<Trophy />}
          title="Achievements"
          value="12"
        />

        <SummaryCard
          icon={<Trophy />}
          title="Current Streak"
          value="12 Days"
        />
      </section>
    </>
  );
}

function MiniStat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-3">
      <p className="text-xs text-white/40">{label}</p>
      <p className="mt-1 text-xl font-semibold">{value}</p>
    </div>
  );
}

function SettingRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] p-3">
      <span>{label}</span>
      <span className="text-cyan-400">{value}</span>
    </div>
  );
}

function SecurityButton({
  text,
}: {
  text: string;
}) {
  return (
    <button className="w-full rounded-xl bg-white/5 p-3 text-left transition hover:bg-white/10">
      {text}
    </button>
  );
}

function ActivityItem({
  text,
}: {
  text: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 p-3 text-white/80">
      ✓ {text}
    </div>
  );
}

function SummaryCard({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 p-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.06),_transparent_60%)]" />

      <div className="relative z-10">
        <div className="mb-4 text-cyan-400">
          {icon}
        </div>

        <p className="text-white/50">
          {title}
        </p>

        <h3 className="mt-2 text-3xl font-bold">
          {value}
        </h3>
      </div>
    </div>
  );
}