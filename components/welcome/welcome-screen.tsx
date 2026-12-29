
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Gift, Sparkles, ArrowRight } from "lucide-react";

type V3 = [number, number, number];
type Item = { z: number; draw: () => void };

const LIGHTS = ["#ffd76a", "#ff5d5d", "#7fe3ff", "#fff4d6"];
const BAUBLES = ["#d7263d", "#f2b84b", "#e9eef5", "#b3122e"];
const rand = (a: number, b: number) => a + Math.random() * (b - a);

// Titik cahaya digambar sekali saja agar animasi tetap ringan
const glowSprite = (color: string) => {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.18, color);
  grad.addColorStop(0.45, color + "55");
  grad.addColorStop(1, color + "00");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return c;
};

export default function WelcomeScreen() {
  const router = useRouter();

  const mainRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const spin = useRef({ angle: 0, speed: 0.35, drag: false, x: 0 });
  const tilt = useRef(0.16);
  const burst = useRef(false);
  const [magic, setMagic] = useState(false);

  useEffect(() => {
    const main = mainRef.current;
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    const ctx = canvas?.getContext("2d");
    if (!main || !canvas || !stage || !ctx) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lights = LIGHTS.map(glowSprite);
    const green = ["#1f7a52", "#2f9e68", "#5cc48d"].map(glowSprite);
    const white = glowSprite("#dff1ff");

    // Daun pohon: kerucut bertingkat
    const needles = Array.from({ length: 1500 }, () => {
      const h = Math.pow(Math.random(), 1.25); // 0 = bawah, 1 = puncak
      const tier = (h * 7) % 1;
      const r = (1 - h) * 165 * (1.1 - tier * 0.45) * rand(0.65, 1) + 5;
      const a = rand(0, Math.PI * 2);
      return {
        p: [Math.cos(a) * r, -160 + h * 360, Math.sin(a) * r] as V3,
        s: rand(9, 18),
        c: Math.floor(rand(0, 3)),
      };
    });

    // Untaian lampu spiral
    const garland = Array.from({ length: 190 }, (_, i) => {
      const h = i / 190;
      const a = h * Math.PI * 13;
      const r = (1 - h) * 172 + 10;
      return {
        p: [Math.cos(a) * r, -150 + h * 345, Math.sin(a) * r] as V3,
        c: i % 4,
      };
    });

    const baubles = Array.from({ length: 34 }, (_, i) => {
      const h = (i / 34) * 0.86 + 0.03;
      const a = i * 2.4;
      const r = (1 - h) * 158 + 8;
      return {
        p: [Math.cos(a) * r, -155 + h * 350, Math.sin(a) * r] as V3,
        r: rand(7, 12) * (1 - h * 0.35),
        c: BAUBLES[i % 4],
      };
    });

    const gifts = [
      { a: 0.3, d: 150, s: 58, c: "#c1121f", r: "#ffd76a" },
      { a: 1.6, d: 185, s: 40, c: "#e9eef5", r: "#c1121f" },
      { a: 2.7, d: 140, s: 50, c: "#1d6b8f", r: "#f4f7fb" },
      { a: 4.0, d: 175, s: 62, c: "#d99a2b", r: "#8f0f1a" },
      { a: 5.3, d: 150, s: 44, c: "#7a1fa2", r: "#ffd76a" },
    ];

    const snow = Array.from({ length: 320 }, () => ({
      x: rand(0, 1),
      y: rand(0, 1),
      z: rand(0.2, 1),
      w: rand(0, 6.28),
    }));

    let sparks: { p: V3; v: V3; life: number; c: number }[] = [];

    let W = 0,
      H = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = main.clientWidth;
      H = main.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(main);

    let frame = 0;
    let last = performance.now();

    const render = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = now / 1000;
      const s = spin.current;

      if (!s.drag) {
        s.speed += ((calm ? 0 : 0.35) - s.speed) * 0.03;
        s.angle += s.speed * dt;
      }

      const box = stage.getBoundingClientRect();
      const base = main.getBoundingClientRect();
      const cx = box.left - base.left + box.width / 2;
      const cy = box.top - base.top + box.height / 2 + 4;
      const k = Math.min(box.width / 430, box.height / 540);
      const cos = Math.cos(s.angle),
        sin = Math.sin(s.angle);
      const ct = Math.cos(tilt.current),
        st = Math.sin(tilt.current);

      const project = ([x, y, z]: V3) => {
        const x1 = x * cos - z * sin;
        const z1 = x * sin + z * cos;
        const y1 = y * ct + z1 * st;
        const z2 = z1 * ct - y * st;
        const f = 900 / (900 + z2);

        return {
          x: cx + x1 * f * k,
          y: cy - y1 * f * k,
          z: z2,
          f: f * k,
        };
      };

      ctx.clearRect(0, 0, W, H);

      // Alas salju dan cincin cahaya
      const floor = project([0, -185, 0]);
      const halo = ctx.createRadialGradient(
        floor.x,
        floor.y,
        0,
        floor.x,
        floor.y,
        260 * k
      );

      halo.addColorStop(0, "rgba(235,246,255,0.55)");
      halo.addColorStop(0.55, "rgba(150,200,230,0.16)");
      halo.addColorStop(1, "rgba(150,200,230,0)");

      ctx.save();
      ctx.translate(floor.x, floor.y);
      ctx.scale(1, 0.3);
      ctx.translate(-floor.x, -floor.y);
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(floor.x, floor.y, 260 * k, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(255,215,106,0.35)";
      ctx.lineWidth = 2;

      [215, 245].forEach((r) => {
        ctx.beginPath();
        ctx.arc(floor.x, floor.y, r * k, 0, Math.PI * 2);
        ctx.stroke();
      });

      ctx.restore();

      const items: Item[] = [];

      const sprite = (
        img: HTMLCanvasElement,
        p: V3,
        size: number,
        alpha = 1
      ) => {
        const q = project(p);
        const d = size * q.f;

        items.push({
          z: q.z,
          draw: () => {
            ctx.globalAlpha =
              alpha * Math.min(1, Math.max(0.35, 0.75 - q.z / 400));
            ctx.drawImage(img, q.x - d / 2, q.y - d / 2, d, d);
            ctx.globalAlpha = 1;
          },
        });
      };

      needles.forEach((n) => sprite(green[n.c], n.p, n.s * 1.5));

      garland.forEach((g, i) =>
        sprite(
          lights[g.c],
          g.p,
          19,
          0.65 + 0.35 * Math.sin(t * 3 + i * 0.7)
        )
      );

      baubles.forEach((b) => {
        const q = project(b.p);
        const r = b.r * q.f;

        items.push({
          z: q.z - 8,
          draw: () => {
            const g = ctx.createRadialGradient(
              q.x - r * 0.35,
              q.y - r * 0.4,
              0,
              q.x,
              q.y,
              r
            );

            g.addColorStop(0, "#ffffff");
            g.addColorStop(0.25, b.c);
            g.addColorStop(1, "#2a0508");

            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(q.x, q.y, r, 0, Math.PI * 2);
            ctx.fill();
          },
        });
      });

      // Kado berbentuk kubus 3D
      gifts.forEach((g) => {
        const h = g.s / 2;
        const gx = Math.cos(g.a) * g.d;
        const gz = Math.sin(g.a) * g.d;
        const gy = -183 + h;

        const v = (x: number, y: number, z: number): V3 => [
          gx + x * h,
          gy + y * h,
          gz + z * h,
        ];

        const faces: { q: V3[]; shade: number }[] = [
          {
            q: [v(-1, 1, -1), v(1, 1, -1), v(1, 1, 1), v(-1, 1, 1)],
            shade: 0,
          },
          {
            q: [v(-1, -1, -1), v(1, -1, -1), v(1, 1, -1), v(-1, 1, -1)],
            shade: 0.15,
          },
          {
            q: [v(1, -1, 1), v(-1, -1, 1), v(-1, 1, 1), v(1, 1, 1)],
            shade: 0.15,
          },
          {
            q: [v(1, -1, -1), v(1, -1, 1), v(1, 1, 1), v(1, 1, -1)],
            shade: 0.35,
          },
          {
            q: [v(-1, -1, 1), v(-1, -1, -1), v(-1, 1, -1), v(-1, 1, 1)],
            shade: 0.35,
          },
        ];

        const drawn = faces
          .map((f) => {
            const pts = f.q.map(project);
            return {
              pts,
              shade: f.shade,
              z: pts.reduce((m, p) => m + p.z, 0) / 4,
            };
          })
          .sort((a, b) => b.z - a.z);

        items.push({
          z: project([gx, gy, gz]).z,
          draw: () => {
            drawn.forEach(({ pts, shade }) => {
              const poly = (
                list: { x: number; y: number }[],
                fill: string
              ) => {
                ctx.beginPath();

                list.forEach((p, i) =>
                  i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)
                );

                ctx.closePath();
                ctx.fillStyle = fill;
                ctx.fill();
              };

              const mix = (a: number, b: number, n: number) => ({
                x: pts[a].x + (pts[b].x - pts[a].x) * n,
                y: pts[a].y + (pts[b].y - pts[a].y) * n,
              });

              poly(pts, g.c);

              poly(
                [
                  mix(0, 1, 0.42),
                  mix(0, 1, 0.58),
                  mix(3, 2, 0.58),
                  mix(3, 2, 0.42),
                ],
                g.r
              );

              poly(pts, `rgba(0,0,0,${shade})`);
            });
          },
        });
      });

      // Bintang puncak
      const top = project([0, 220, 0]);

      items.push({
        z: top.z - 20,
        draw: () => {
          const R = 26 * top.f * (1 + 0.08 * Math.sin(t * 3));

          ctx.save();
          ctx.translate(top.x, top.y);
          ctx.globalCompositeOperation = "lighter";
          ctx.drawImage(lights[0], -R * 4, -R * 4, R * 8, R * 8);

          ctx.strokeStyle = "rgba(255,230,160,0.35)";

          for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 + t * 0.2;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(
              Math.cos(a) * R * 3.4,
              Math.sin(a) * R * 3.4
            );
            ctx.stroke();
          }

          ctx.globalCompositeOperation = "source-over";
          ctx.fillStyle = "#ffe39a";
          ctx.beginPath();

          for (let i = 0; i < 10; i++) {
            const a = (i * Math.PI) / 5 - Math.PI / 2;
            const r = i % 2 ? R * 0.45 : R;
            ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
          }

          ctx.closePath();
          ctx.fill();
          ctx.restore();
        },
      });

      // Efek ledakan cahaya ketika tombol Nyalakan keajaiban ditekan
      if (burst.current) {
        burst.current = false;

        for (let i = 0; i < 180; i++) {
          const a = rand(0, 6.28);
          const u = rand(-1, 1);
          const v = rand(120, 320);
          const q = Math.sqrt(1 - u * u);

          sparks.push({
            p: [0, 220, 0],
            v: [
              Math.cos(a) * q * v,
              u * v + 60,
              Math.sin(a) * q * v,
            ],
            life: rand(1.2, 2.4),
            c: i % 4,
          });
        }
      }

      sparks = sparks.filter((p) => (p.life -= dt) > 0);

      sparks.forEach((p) => {
        p.v[1] -= 140 * dt;
        p.p = [
          p.p[0] + p.v[0] * dt,
          p.p[1] + p.v[1] * dt,
          p.p[2] + p.v[2] * dt,
        ];

        sprite(lights[p.c], p.p, 22, Math.min(1, p.life));
      });

      items.sort((a, b) => b.z - a.z).forEach((i) => i.draw());

      // Salju berlapis: yang dekat lebih besar dan cepat
      snow.forEach((f) => {
        if (!calm) f.y = (f.y + dt * 0.09 * f.z) % 1;

        const x = f.x * W + Math.sin(t * 0.8 + f.w) * 22 * f.z;
        const d = 2 + f.z * f.z * 11;

        ctx.globalAlpha = 0.25 + f.z * 0.6;
        ctx.drawImage(white, x - d / 2, f.y * H - d / 2, d, d);
      });

      ctx.globalAlpha = 1;

      frame = requestAnimationFrame(render);
    };

    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  // Tombol pertama: memunculkan ledakan cahaya pada pohon Natal
  const celebrate = () => {
    burst.current = true;
    spin.current.speed = 4;
    setMagic(true);
  };

  // Tombol kedua: masuk ke halaman utama Wonderland
  const enterWonderland = () => {
    router.push("/home");
  };

  const release = () => {
    spin.current.drag = false;
  };

  return (
    <main
      ref={mainRef}
      className="relative min-h-screen overflow-hidden bg-forest"
    >
      {/* Langit malam dan aurora */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,#245a47_0%,#0d2a2b_40%,#050f1c_85%)]" />

      <motion.div
        animate={{ x: ["-8%", "8%", "-8%"], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-40 left-0 h-96 w-full rounded-full bg-gradient-to-r from-emerald-400/30 via-cyan-300/20 to-rose-500/20 blur-3xl"
      />

      {/* Bulan */}
      <div className="pointer-events-none absolute right-8 top-8 h-16 w-16 rounded-full bg-[radial-gradient(circle_at_35%_35%,#fffdf0,#f3d98b)] shadow-[0_0_70px_20px_rgba(255,224,150,0.35)] sm:h-24 sm:w-24" />

      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div className="relative z-10 mx-auto grid min-h-screen max-w-6xl items-center gap-4 px-6 py-12 lg:grid-cols-2">
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="flex flex-col items-center text-center lg:items-start lg:text-left"
        >
          <h1 className="font-display text-6xl font-semibold tracking-tight text-cream drop-shadow-[0_0_30px_rgba(255,215,106,0.45)] sm:text-8xl">
            X-MAST<span className="text-gold">.</span>
          </h1>

          <p className="mt-4 font-decorative text-2xl italic text-gold sm:text-3xl">
            A Little World of Christmas Magic
          </p>

          <p className="mt-6 max-w-md text-sm leading-8 text-snow/80 sm:text-base">
            A little place filled with warmth, wonder,
            beautiful memories, and the magic of Christmas.
          </p>

          {/* Tombol pertama: Nyalakan keajaiban */}
          <motion.button
            type="button"
            onClick={celebrate}
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95, y: 3 }}
            className="mt-9 flex items-center gap-3 rounded-full border border-amber-200/60 bg-gradient-to-b from-red-500 to-red-800 px-8 py-4 text-sm font-semibold text-white shadow-[0_6px_0_#5c0b12,0_14px_40px_rgba(220,38,38,0.5)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200"
          >
            {magic ? <Sparkles size={18} /> : <Gift size={18} />}
            Nyalakan keajaiban
          </motion.button>

          {/* Pesan setelah efek keajaiban aktif */}
          <p
            aria-live="polite"
            className="mt-6 min-h-6 text-sm text-gold"
          >
            {magic
              ? "Merry Christmas! Semoga harimu penuh sukacita."
              : ""}
          </p>

          {/* Tombol kedua: masuk ke Christmas Wonderland */}
          <motion.button
            type="button"
            onClick={enterWonderland}
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95, y: 3 }}
            className="mt-3 flex items-center justify-center gap-3 rounded-full border border-amber-200/70 bg-gradient-to-r from-amber-100 via-amber-200 to-yellow-500 px-8 py-4 text-sm font-bold tracking-wide text-[#17372c] shadow-[0_6px_0_#98732d,0_14px_35px_rgba(216,182,106,0.25)] transition-shadow hover:shadow-[0_8px_0_#98732d,0_18px_45px_rgba(216,182,106,0.4)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200"
          >
            ENTER CHRISTMAS WONDERLAND
            <ArrowRight size={18} />
          </motion.button>
        </motion.section>

        {/* Area pohon 3D: geser untuk memutar */}
        <div
          ref={stageRef}
          role="img"
          aria-label="Pohon Natal 3D yang berputar dengan lampu, hiasan, dan kado"
          className="h-[68vh] min-h-[420px] w-full cursor-grab touch-pan-y active:cursor-grabbing"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            spin.current.drag = true;
            spin.current.x = e.clientX;
          }}
          onPointerMove={(e) => {
            const box = e.currentTarget.getBoundingClientRect();
            tilt.current =
              0.08 + ((e.clientY - box.top) / box.height) * 0.2;

            const s = spin.current;
            if (!s.drag) return;

            const dx = e.clientX - s.x;
            s.x = e.clientX;
            s.angle -= dx * 0.01;
            s.speed = -dx * 0.25;
          }}
          onPointerUp={release}
          onPointerCancel={release}
        />
      </div>

      <p className="absolute bottom-4 w-full text-center text-xs text-cream/50">
        Made with love by X-MAST
      </p>
    </main>
  );
}
