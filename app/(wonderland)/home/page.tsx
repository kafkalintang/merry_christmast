
"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, TreePine } from "lucide-react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#102D26] px-6">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,#245a47_0%,#102D26_50%,#071713_100%)]" />

      {/* Aurora */}
      <motion.div
        animate={{
          x: ["-10%", "10%", "-10%"],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -top-40 left-0 h-96 w-full rounded-full bg-gradient-to-r from-emerald-400/20 via-cyan-300/20 to-amber-300/20 blur-3xl"
      />

      {/* Content */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 flex max-w-2xl flex-col items-center text-center"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mb-8 flex h-24 w-24 items-center justify-center rounded-full border border-[#D8B66A]/40 bg-[#D8B66A]/10 shadow-[0_0_60px_rgba(216,182,106,0.15)]"
        >
          <TreePine size={48} className="text-[#D8B66A]" />
        </motion.div>

        <p className="mb-4 flex items-center gap-2 text-xs tracking-[0.4em] text-[#D8B66A]">
          <Sparkles size={14} />
          WELCOME TO
          <Sparkles size={14} />
        </p>

        <h1 className="font-display text-5xl font-semibold text-[#F5E8C9] sm:text-7xl">
          Christmas
          <span className="block text-[#D8B66A]">Wonderland.</span>
        </h1>

        <p className="mt-6 max-w-md text-sm leading-8 text-[#EAF2F4]/70 sm:text-base">
          You've entered a little world filled with Christmas
          magic, warmth, beautiful memories, and wonderful surprises.
        </p>

        <div className="mt-10 rounded-full border border-[#D8B66A]/30 bg-[#D8B66A]/10 px-6 py-3">
          <p className="text-xs tracking-widest text-[#F5E8C9]/80">
            YOUR CHRISTMAS JOURNEY BEGINS HERE
          </p>
        </div>

        <button
          onClick={() => router.push("/")}
          className="mt-10 flex items-center gap-2 text-sm text-[#D8B66A]/70 transition hover:text-[#F5E8C9]"
        >
          <ArrowLeft size={16} />
          Back to Welcome Screen
        </button>
      </motion.section>

      <p className="absolute bottom-5 text-xs text-[#F5E8C9]/40">
        Made with love by X-MAST
      </p>
    </main>
  );
}
