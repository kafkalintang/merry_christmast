
"use client";

import { motion } from "framer-motion";
import { Sparkles, Snowflake } from "lucide-react";

export default function WelcomeScreen() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-forest px-6 py-16">

      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#21483b_0%,_#102d26_65%)]" />

      {/* Decorative lights */}
      <div className="pointer-events-none absolute left-10 top-10 text-gold/40">
        <Sparkles size={32} />
      </div>

      <div className="pointer-events-none absolute bottom-16 right-12 text-gold/30">
        <Snowflake size={42} />
      </div>

      {/* Main content */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        <motion.div
          animate={{ rotate: [0, 8, -8, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mb-8 text-7xl md:text-8xl"
        >
          🎄
        </motion.div>

        <p className="mb-5 text-xs font-medium uppercase tracking-[0.45em] text-gold">
          A Christmas Experience
        </p>

        <h1 className="font-display text-5xl font-semibold tracking-tight text-cream sm:text-7xl">
          X-MAST
          <span className="text-gold">.</span>
        </h1>

        <p className="mt-6 font-decorative text-2xl italic text-cream/80 sm:text-3xl">
          A Little World of Christmas Magic
        </p>

        <div className="my-9 h-px w-24 bg-gold/60" />

        <p className="max-w-xl text-sm leading-8 text-snow/70 sm:text-base">
          A little place filled with warmth, wonder,
          beautiful memories, and the magic of Christmas.
        </p>

        <p className="mt-12 text-xs tracking-[0.3em] text-gold/70">
          CHRISTMAS WONDERLAND
        </p>
      </motion.section>

      <p className="absolute bottom-6 text-[10px] tracking-widest text-cream/30">
        MADE WITH LOVE · X-MAST
      </p>
    </main>
  );
}
