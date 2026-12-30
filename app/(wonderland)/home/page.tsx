
"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Sparkles,
  Star,
  TreePine,
  Snowflake,
  Gift,
  Moon,
} from "lucide-react";

const navItems = [
  { label: "HOME", href: "#home" },
  { label: "THE WONDERLAND", href: "#wonderland" },
  { label: "MY CHRISTMAS", href: "#christmas" },
];

const floatingStars = [
  { left: "8%", top: "18%", delay: 0 },
  { left: "18%", top: "42%", delay: 0.8 },
  { left: "82%", top: "20%", delay: 1.2 },
  { left: "91%", top: "48%", delay: 0.4 },
  { left: "72%", top: "12%", delay: 1.6 },
  { left: "32%", top: "15%", delay: 0.5 },
];

export default function HomePage() {
  return (
    <main
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#102D26] text-[#F5E8C9]"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-emerald-400/10 blur-[120px]" />

        <div className="absolute -right-40 top-1/3 h-[400px] w-[400px] rounded-full bg-amber-300/10 blur-[120px]" />

        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-emerald-500/10 blur-[130px]" />
      </div>

      {/* STARS */}
      {floatingStars.map((star, index) => (
        <motion.div
          key={index}
          className="pointer-events-none absolute z-10 text-amber-200/70"
          style={{
            left: star.left,
            top: star.top,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [0.7, 1.2, 0.7],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: star.delay,
          }}
        >
          <Star size={12} fill="currentColor" />
        </motion.div>
      ))}

      {/* NAVIGATION */}
      <header className="relative z-30 mx-auto flex max-w-7xl items-center justify-between px-6 py-7 md:px-12">
        <a href="#home" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-amber-200/40 bg-white/5 text-amber-200">
            <TreePine size={21} />
          </div>

          <div>
            <h1 className="font-serif text-xl tracking-[0.25em] text-amber-100">
              X-MAST
            </h1>
            <p className="text-[8px] tracking-[0.3em] text-emerald-100/50">
              A LITTLE WORLD OF CHRISTMAS MAGIC
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[10px] tracking-[0.2em] text-emerald-50/70 transition hover:text-amber-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#christmas"
          className="hidden items-center gap-2 rounded-full border border-amber-200/30 px-5 py-2.5 text-[10px] tracking-widest text-amber-100 transition hover:bg-amber-100 hover:text-[#102D26] sm:flex"
        >
          EXPLORE <Sparkles size={13} />
        </a>
      </header>

      {/* HERO */}
      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-100px)] max-w-7xl flex-col items-center justify-center px-6 pb-20 pt-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-7 flex items-center gap-3"
        >
          <span className="h-px w-10 bg-amber-200/50" />
          <p className="text-[10px] tracking-[0.4em] text-amber-200/80">
            WELCOME TO YOUR LITTLE CHRISTMAS WORLD
          </p>
          <span className="h-px w-10 bg-amber-200/50" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative z-20 max-w-4xl font-serif text-5xl leading-[1.15] text-[#F5E8C9] sm:text-6xl md:text-8xl"
        >
          Where Christmas
          <span className="mt-2 block bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-400 bg-clip-text italic text-transparent">
            Comes to Life.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-7 max-w-xl text-sm leading-7 text-emerald-50/60 md:text-base"
        >
          Step into a little world filled with Christmas lights,
          beautiful memories, warm wishes, and a little bit of magic.
        </motion.p>

        {/* CHRISTMAS TREE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.4 }}
          className="relative my-8 flex h-[270px] w-full max-w-md items-center justify-center"
        >
          <div className="absolute bottom-5 h-32 w-64 rounded-full bg-emerald-300/10 blur-[65px]" />

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="relative flex flex-col items-center"
          >
            <Star
              size={35}
              fill="#E8C978"
              className="z-10 mb-[-4px] text-amber-200 drop-shadow-[0_0_18px_rgba(232,201,120,0.8)]"
            />

            <div className="h-0 w-0 border-x-[105px] border-b-[145px] border-x-transparent border-b-[#245640] drop-shadow-[0_0_25px_rgba(40,120,75,0.25)]" />

            <div className="-mt-12 h-0 w-0 border-x-[80px] border-b-[115px] border-x-transparent border-b-[#1B4936]" />

            <div className="-mt-9 h-0 w-0 border-x-[55px] border-b-[85px] border-x-transparent border-b-[#2D6948]" />

            <div className="relative z-10 -mt-1 flex gap-8">
              <span className="h-3 w-3 rounded-full bg-amber-200 shadow-[0_0_15px_#F5D88A]" />
              <span className="h-3 w-3 rounded-full bg-red-300 shadow-[0_0_15px_#FCA5A5]" />
              <span className="h-3 w-3 rounded-full bg-amber-100 shadow-[0_0_15px_#F5D88A]" />
            </div>

            <div className="h-10 w-8 bg-[#8A5837]" />
          </motion.div>

          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
            className="absolute h-[250px] w-[250px] rounded-full border border-dashed border-amber-200/15"
          />
        </motion.div>

        <motion.a
          href="#wonderland"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group flex items-center gap-3 rounded-full border border-amber-200/50 bg-gradient-to-r from-amber-100 to-amber-300 px-8 py-4 text-xs font-semibold tracking-[0.15em] text-[#17372C] shadow-[0_0_35px_rgba(216,182,106,0.15)] transition hover:shadow-[0_0_45px_rgba(216,182,106,0.35)]"
        >
          DISCOVER THE MAGIC
          <ArrowRight size={16} className="transition group-hover:translate-x-1" />
        </motion.a>

        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-7 flex flex-col items-center gap-2 text-emerald-100/40"
        >
          <span className="text-[8px] tracking-[0.3em]">SCROLL TO EXPLORE</span>
          <ArrowDown size={15} />
        </motion.div>
      </section>

      {/* WONDERLAND INTRO */}
      <section
        id="wonderland"
        className="relative z-10 border-t border-white/10 bg-[#0B241E]/70 px-6 py-28"
      >
        <div className="mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Sparkles className="mx-auto mb-5 text-amber-200" size={25} />

            <p className="text-[10px] tracking-[0.4em] text-amber-200/70">
              A WORLD MADE OF CHRISTMAS MAGIC
            </p>

            <h3 className="mt-5 font-serif text-4xl text-[#F5E8C9] md:text-6xl">
              A Little Wonderland
              <span className="block italic text-amber-200">
                Just for You.
              </span>
            </h3>

            <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-emerald-50/55">
              Every little sparkle tells a story. Every light holds a
              memory. And every corner of this world is waiting to be
              discovered.
            </p>
          </motion.div>

          <div className="mt-16 grid gap-5 text-left md:grid-cols-3">
            {[
              {
                icon: TreePine,
                title: "A Magical Tree",
                description: "A place where Christmas magic begins.",
              },
              {
                icon: Gift,
                title: "Little Surprises",
                description: "Discover the joy hidden in every gift.",
              },
              {
                icon: Snowflake,
                title: "Winter Memories",
                description: "Keep the beautiful moments close.",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="rounded-2xl border border-amber-100/10 bg-white/[0.035] p-8 transition hover:border-amber-200/30 hover:bg-white/[0.06]"
                >
                  <Icon size={25} className="mb-6 text-amber-200" />

                  <h4 className="font-serif text-xl text-amber-50">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-emerald-50/50">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CHRISTMAS MESSAGE */}
      <section
        id="christmas"
        className="relative z-10 overflow-hidden px-6 py-28 text-center"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#102D26] via-[#183B2E] to-[#102D26]" />

        <div className="relative mx-auto max-w-3xl">
          <Moon className="mx-auto mb-6 text-amber-200" size={30} />

          <p className="text-[10px] tracking-[0.4em] text-amber-200/70">
            A LITTLE CHRISTMAS REMINDER
          </p>

          <h3 className="mt-7 font-serif text-4xl leading-tight text-[#F5E8C9] md:text-6xl">
            May your days be
            <span className="block italic text-amber-200">
              filled with wonder.
            </span>
          </h3>

          <p className="mx-auto mt-7 max-w-lg text-sm leading-8 text-emerald-50/55">
            May this Christmas bring warmth to your heart,
            happiness to your days, and countless little
            reasons to smile.
          </p>

          <div className="mt-10 flex items-center justify-center gap-3 text-xs tracking-widest text-amber-100/60">
            <Star size={12} />
            MERRY CHRISTMAS
            <Star size={12} />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/10 px-6 py-8 text-center">
        <p className="font-serif text-lg tracking-[0.25em] text-amber-100">
          X-MAST
        </p>

        <p className="mt-2 text-[9px] tracking-[0.2em] text-emerald-50/35">
          A LITTLE WORLD OF CHRISTMAS MAGIC
        </p>

        <p className="mt-5 text-[10px] text-emerald-50/30">
          Made with love and a little Christmas magic.
        </p>
      </footer>
    </main>
  );
}
