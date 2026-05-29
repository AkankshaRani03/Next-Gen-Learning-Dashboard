"use client";

import { motion } from "framer-motion";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="relative overflow-hidden rounded-3xl border border-red-500/20 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-10 shadow-2xl max-w-md w-full text-center"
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

        {/* Radial glow */}
        <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,_rgba(239,68,68,0.08),_transparent_70%)]" />

        {/* Content */}
        <div className="relative z-10">
          <div className="flex justify-center mb-6">
            <div className="flex items-center justify-center h-16 w-16 rounded-2xl border border-red-500/20 bg-red-500/10">
              <AlertTriangle className="h-8 w-8 text-red-400" />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white mb-3">
            Something went wrong
          </h2>

          <p className="text-white/50 text-sm mb-2">
            {error.message || "An unexpected error occurred."}
          </p>

          {error.digest && (
            <p className="text-white/30 text-xs mb-8 font-mono">
              Error ID: {error.digest}
            </p>
          )}

          <motion.button
            onClick={reset}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 px-6 py-3 text-sm font-medium text-white transition-colors"
          >
            <RefreshCw className="h-4 w-4" />
            Try again
          </motion.button>
        </div>
      </motion.div>
    </main>
  );
}