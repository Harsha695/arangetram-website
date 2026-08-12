"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const cinzel = '"Cinzel", "Times New Roman", serif';

const MAPS_URL = "https://maps.app.goo.gl/fcqMwBniM8Rn9kNg8";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: "easeOut" as const, delay },
  }),
};

const particles = [
  { left: "8%", top: "15%", delay: 0, duration: 5.5 },
  { left: "18%", top: "55%", delay: 0.6, duration: 6.2 },
  { left: "32%", top: "28%", delay: 1.1, duration: 5.8 },
  { left: "48%", top: "72%", delay: 0.4, duration: 6.5 },
  { left: "62%", top: "20%", delay: 1.5, duration: 5.7 },
  { left: "74%", top: "48%", delay: 0.8, duration: 6.4 },
  { left: "86%", top: "32%", delay: 1.3, duration: 5.9 },
  { left: "92%", top: "68%", delay: 0.3, duration: 6.1 },
];

function CornerOrnament({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const posClass = {
    tl: "left-2 top-2",
    tr: "right-2 top-2 rotate-90",
    bl: "left-2 bottom-2 -rotate-90",
    br: "right-2 bottom-2 rotate-180",
  }[position];

  return (
    <div className={`pointer-events-none absolute ${posClass} h-5 w-5`} aria-hidden="true">
      <div className="absolute left-0 top-0 h-3 w-3 border-l border-t border-[#d4af37]/75" />
      <div className="absolute left-1 top-1 h-1.5 w-1.5 rounded-full bg-[#d4af37]/60 shadow-[0_0_6px_rgba(212,175,55,0.5)]" />
    </div>
  );
}

function TempleBorder({ side }: { side: "left" | "right" }) {
  const sidePos = side === "left" ? "left-0" : "right-0";
  const borderSide = side === "left" ? "border-r" : "border-l";
  const align = side === "left" ? "items-end pr-1" : "items-start pl-1";
  const innerAlign = side === "left" ? "right-0" : "left-0";

  return (
    <div
      className={`pointer-events-none absolute bottom-0 top-0 ${sidePos} z-10 hidden w-[4.5rem] md:block`}
      aria-hidden="true"
    >
      <div
        className={`relative h-full w-full ${borderSide} border-[#d4af37]/45 bg-gradient-to-b from-[#d4af37]/22 via-[#2b0a12]/20 to-[#d4af37]/22 shadow-[inset_0_0_30px_rgba(212,175,55,0.08)]`}
      >
        <div className={`absolute inset-y-0 ${innerAlign} w-px bg-[#d4af37]/25`} />
        <div className={`absolute inset-y-8 flex w-full flex-col justify-between ${align}`}>
          {Array.from({ length: 9 }).map((_, idx) => (
            <div key={`${side}-orb-${idx}`} className="relative">
              <div className="h-4 w-4 rounded-full border border-[#d4af37]/60 bg-[#5f3a17]/55 shadow-[0_0_10px_rgba(212,175,55,0.25)]" />
              <div className="absolute inset-0 m-auto h-1.5 w-1.5 rounded-full bg-[#d4af37]/70" />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-[repeating-linear-gradient(180deg,rgba(212,175,55,0.16),rgba(212,175,55,0.16)_2px,transparent_2px,transparent_12px)]" />
      </div>
    </div>
  );
}

function GoldenParticles({ reducedMotion }: { reducedMotion: boolean | null }) {
  return (
    <>
      {particles.map((p) => (
        <motion.span
          key={`${p.left}-${p.top}`}
          className="pointer-events-none absolute z-10 h-1.5 w-1.5 rounded-full bg-[#d4af37]/70 shadow-[0_0_12px_rgba(212,175,55,0.6)]"
          style={{ left: p.left, top: p.top }}
          animate={reducedMotion ? undefined : { y: [0, -12, 0], opacity: [0.2, 0.85, 0.2] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
      ))}
    </>
  );
}

function SectionBackground({ reducedMotion }: { reducedMotion: boolean | null }) {
  const uid = useId().replace(/:/g, "");
  const gradId = `finale-mandala-${uid}`;

  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.12),rgba(43,10,18,0.92)_55%,rgba(43,10,18,1)_100%)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.14)_0%,transparent_65%)] md:h-[42rem] md:w-[42rem]" />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <motion.div
          className="h-[38rem] w-[38rem] opacity-[0.08] md:h-[52rem] md:w-[52rem]"
          animate={reducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 200, ease: "linear", repeat: Number.POSITIVE_INFINITY }}
        >
          <svg viewBox="0 0 400 400" className="h-full w-full" fill="none">
            <defs>
              <radialGradient id={gradId} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
              </radialGradient>
            </defs>
            {Array.from({ length: 12 }).map((_, i) => (
              <g key={i} transform={`rotate(${i * 30} 200 200)`}>
                <path d="M200 10 C210 60, 230 100, 200 140 C170 100, 190 60, 200 10Z" stroke="#D4AF37" strokeWidth="0.5" fill={`url(#${gradId})`} />
              </g>
            ))}
          </svg>
        </motion.div>
      </div>
      <GoldenParticles reducedMotion={reducedMotion} />
      <TempleBorder side="left" />
      <TempleBorder side="right" />
    </>
  );
}

function ActionCard({
  icon,
  title,
  onClick,
  index,
  reducedMotion,
}: {
  icon: string;
  title: string;
  onClick: () => void;
  index: number;
  reducedMotion: boolean | null;
}) {
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples((prev) => [...prev, { x, y, id }]);
    setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 600);
    onClick();
  };

  return (
    <motion.button
      type="button"
      className="group relative w-full overflow-hidden rounded-xl border border-[#d4af37]/45 bg-gradient-to-br from-[#3a1220]/75 via-[#2b0a12]/88 to-[#1a0610]/95 px-5 py-5 text-left shadow-[0_8px_32px_rgba(0,0,0,0.45),0_0_20px_rgba(212,175,55,0.08)] backdrop-blur-[2px] transition-colors duration-500 hover:border-[#d4af37]/75 md:px-6 md:py-6"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeUp}
      custom={index * 0.08}
      animate={reducedMotion ? undefined : { y: [0, -4, 0] }}
      transition={{ y: { duration: 4 + index * 0.4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" } }}
      whileHover={reducedMotion ? undefined : { y: -6, transition: { duration: 0.3 } }}
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
    >
      <div className="pointer-events-none absolute inset-[3px] rounded-[0.7rem] border border-[#d4af37]/15" />
      <motion.div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-[#ffe08a]/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        animate={reducedMotion ? undefined : { x: ["-100%", "200%"] }}
        transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", repeatDelay: 4 }}
      />
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.1),transparent_70%)]" />
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          className="pointer-events-none absolute h-4 w-4 rounded-full bg-[#d4af37]/30"
          style={{ left: r.x, top: r.y }}
          initial={{ scale: 0, opacity: 0.6 }}
          animate={{ scale: 20, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      ))}
      <CornerOrnament position="tl" />
      <CornerOrnament position="tr" />
      <span className="relative flex items-center gap-4">
        <span className="text-2xl md:text-3xl" aria-hidden="true">{icon}</span>
        <span className="text-sm uppercase tracking-[0.14em] text-[#D4AF37] md:text-base" style={{ fontFamily: cinzel }}>
          {title}
        </span>
      </span>
    </motion.button>
  );
}

function VenueSection({
  reducedMotion,
}: {
  reducedMotion: boolean | null;
}) {
  const openMaps = () => window.open(MAPS_URL, "_blank", "noopener,noreferrer");

  const shareLocation = async () => {
    const shareData = {
      title: "Arangetram Venue",
      text: "S-VYASA University, Bengaluru — Arangetram Venue",
      url: MAPS_URL,
    };
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        /* fall through to clipboard */
      }
    }
    try {
      await navigator.clipboard.writeText(MAPS_URL);
    } catch {
      // Sharing is unavailable on this device.
    }
  };

  const actions = [
    { icon: "🗺", title: "Open in Google Maps", onClick: openMaps },
    { icon: "📍", title: "Get Directions", onClick: openMaps },
    { icon: "📤", title: "Share Location", onClick: shareLocation },
  ];

  return (
    <div className="relative z-20 flex min-h-[24rem] items-center px-6 py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
        {actions.map((action, i) => (
          <ActionCard key={action.title} {...action} index={i} reducedMotion={reducedMotion} />
        ))}
      </div>

    </div>
  );
}

export default function FinaleSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#2B0A12] text-[#F8F5EE]">
      <SectionBackground reducedMotion={reducedMotion} />
      <VenueSection reducedMotion={reducedMotion} />
    </section>
  );
}
