"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

const particles = [
  { left: "8%", top: "22%", delay: 0, duration: 5.5 },
  { left: "18%", top: "68%", delay: 0.8, duration: 6.2 },
  { left: "27%", top: "38%", delay: 1.2, duration: 5.8 },
  { left: "36%", top: "78%", delay: 0.4, duration: 6.5 },
  { left: "49%", top: "26%", delay: 1.7, duration: 5.7 },
  { left: "58%", top: "62%", delay: 0.6, duration: 6.8 },
  { left: "67%", top: "32%", delay: 1.4, duration: 5.9 },
  { left: "76%", top: "72%", delay: 0.2, duration: 6.1 },
  { left: "86%", top: "44%", delay: 1.1, duration: 6.4 },
  { left: "92%", top: "18%", delay: 1.9, duration: 5.6 },
];

const jasminePetals = [
  { left: "14%", top: "26%", delay: 0.4, duration: 13 },
  { left: "24%", top: "66%", delay: 1.2, duration: 15 },
  { left: "34%", top: "38%", delay: 2.1, duration: 14 },
  { left: "46%", top: "72%", delay: 0.8, duration: 16 },
  { left: "58%", top: "28%", delay: 1.7, duration: 14.5 },
  { left: "69%", top: "58%", delay: 2.5, duration: 15.5 },
  { left: "79%", top: "34%", delay: 1.5, duration: 13.8 },
  { left: "88%", top: "74%", delay: 0.9, duration: 16.5 },
];

function Lamp({ side }: { side: "left" | "right" }) {
  const sideClass = side === "left" ? "left-5 md:left-16" : "right-5 md:right-16";

  return (
    <motion.div
      className={`absolute bottom-10 ${sideClass} z-20 hidden md:block`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 0.85, y: 0 }}
      transition={{ delay: 0.6, duration: 1.2 }}
    >
      <div className="relative h-40 w-14">
        <div className="absolute bottom-0 left-1/2 h-28 w-1 -translate-x-1/2 rounded-full bg-[#d4af37]/85" />
        <div className="absolute bottom-24 left-1/2 h-4 w-12 -translate-x-1/2 rounded-full border border-[#d4af37]/80 bg-[#6f4b1d]/90" />
        <div className="absolute bottom-28 left-1/2 h-7 w-7 -translate-x-1/2 rounded-full border border-[#d4af37]/80 bg-[#8c5b28]/90" />
        <motion.div
          className="absolute bottom-[8.6rem] left-1/2 h-10 w-6 -translate-x-1/2"
          animate={{ opacity: [0.65, 1, 0.75], y: [0, -2, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.8, ease: "easeInOut" }}
        >
          <div className="absolute inset-0 rounded-full bg-[#d4af37]/35 blur-md" />
          <div className="absolute bottom-0 left-1/2 h-8 w-4 -translate-x-1/2 rounded-t-full bg-gradient-to-t from-[#d4af37] via-[#ffe08a] to-[#fff8d6]" />
        </motion.div>
      </div>
    </motion.div>
  );
}

function Lotus({ side }: { side: "left" | "right" }) {
  const sideClass = side === "left" ? "left-6 md:left-24" : "right-6 md:right-24";

  return (
    <motion.div
      className={`absolute bottom-28 ${sideClass} z-20 hidden md:block`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.75 }}
      transition={{ delay: 0.75, duration: 1.2 }}
    >
      <div className="relative h-10 w-16">
        <div className="absolute left-6 top-0 h-8 w-4 rounded-t-full bg-[#d4af37]/70" />
        <div className="absolute left-3 top-1 h-7 w-4 -rotate-[26deg] rounded-t-full bg-[#d4af37]/55" />
        <div className="absolute left-9 top-1 h-7 w-4 rotate-[26deg] rounded-t-full bg-[#d4af37]/55" />
        <div className="absolute left-1 top-3 h-6 w-4 -rotate-[45deg] rounded-t-full bg-[#d4af37]/40" />
        <div className="absolute left-11 top-3 h-6 w-4 rotate-[45deg] rounded-t-full bg-[#d4af37]/40" />
      </div>
    </motion.div>
  );
}

function TempleBorder({ side }: { side: "left" | "right" }) {
  const sidePos = side === "left" ? "left-0" : "right-0";
  const borderSide = side === "left" ? "border-r" : "border-l";
  const align = side === "left" ? "items-end" : "items-start";

  return (
    <div
      className={`pointer-events-none absolute bottom-0 top-0 ${sidePos} z-20 hidden w-16 md:block`}
      aria-hidden="true"
    >
      <div
        className={`relative h-full w-full ${borderSide} border-[#d4af37]/35 bg-gradient-to-b from-[#d4af37]/18 via-[#2b0a12]/15 to-[#d4af37]/18`}
      >
        <div className={`absolute inset-y-6 flex w-full flex-col justify-between ${align}`}>
          {Array.from({ length: 7 }).map((_, idx) => (
            <div
              key={`${side}-${idx}`}
              className="h-5 w-5 rounded-full border border-[#d4af37]/55 bg-[#5f3a17]/50 shadow-[0_0_12px_rgba(212,175,55,0.22)]"
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-[repeating-linear-gradient(180deg,rgba(212,175,55,0.14),rgba(212,175,55,0.14)_3px,transparent_3px,transparent_15px)]" />
      </div>
    </div>
  );
}

function ImageOrPlaceholder({
  src,
  alt,
  sizeClass,
  fallbackLabel,
  circle = true,
  unoptimized = false,
  objectPosition = "center",
}: {
  src: string;
  alt: string;
  sizeClass: string;
  fallbackLabel: string;
  circle?: boolean;
  unoptimized?: boolean;
  objectPosition?: string;
}) {
  const [failed, setFailed] = useState(false);
  const shape = circle ? "rounded-full" : "rounded-2xl";

  if (failed) {
    return (
      <div
        className={`relative ${sizeClass} ${shape} border border-[#d4af37]/70 bg-gradient-to-br from-[#5f3a17]/70 to-[#2b0a12]/95 p-2 shadow-[0_0_25px_rgba(212,175,55,0.3)]`}
      >
        <div className={`flex h-full w-full items-center justify-center ${shape} bg-[#2b0a12]/85 text-center`}>
          <p className="px-3 font-serif text-xs uppercase tracking-[0.14em] text-[#d4af37] md:text-sm">{fallbackLabel}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative ${sizeClass} ${shape} overflow-hidden border border-[#d4af37]/75 bg-[#2b0a12]/70 p-1 shadow-[0_0_25px_rgba(212,175,55,0.28)]`}
    >
      <div className={`relative h-full w-full ${shape} overflow-hidden`}>
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized={unoptimized}
          className="object-cover"
          style={{ objectPosition }}
          sizes="(max-width: 768px) 35vw, 240px"
          onError={() => setFailed(true)}
        />
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-x-hidden bg-[#2B0A12] text-[#f5efe6]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.16),rgba(43,10,18,0.9)_55%,rgba(43,10,18,1)_100%)]" />

      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
        <motion.div
          className="h-[34rem] w-[34rem] rounded-full bg-[conic-gradient(from_0deg,rgba(212,175,55,0.00)_0deg,rgba(212,175,55,0.30)_22deg,rgba(212,175,55,0.00)_46deg,rgba(212,175,55,0.24)_69deg,rgba(212,175,55,0.00)_94deg,rgba(212,175,55,0.18)_122deg,rgba(212,175,55,0.00)_156deg,rgba(212,175,55,0.22)_194deg,rgba(212,175,55,0.00)_232deg,rgba(212,175,55,0.26)_278deg,rgba(212,175,55,0.00)_320deg,rgba(212,175,55,0.16)_348deg,rgba(212,175,55,0.00)_360deg)] blur-[1px] md:h-[46rem] md:w-[46rem]"
          animate={{ rotate: 360 }}
          transition={{ duration: 75, ease: "linear", repeat: Number.POSITIVE_INFINITY }}
        />
      </div>

      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 0.6, scale: 1 }}
          transition={{ duration: 1.5 }}
        >
          <div className="absolute inset-0 rounded-full bg-[#d4af37]/30 blur-3xl" />
          <ImageOrPlaceholder
            src="/images/nataraja.png"
            alt="Nataraja"
            sizeClass="h-[18rem] w-[18rem] md:h-[28rem] md:w-[28rem]"
            fallbackLabel="Nataraja Image"
          />
        </motion.div>
      </div>

      <TempleBorder side="left" />
      <TempleBorder side="right" />

      <div className="pointer-events-none absolute bottom-0 left-0 z-10 h-40 w-40 rounded-tr-[6rem] border-t border-r border-[#d4af37]/30 bg-[#d4af37]/10 blur-[1px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 z-10 h-40 w-40 rounded-tl-[6rem] border-t border-l border-[#d4af37]/30 bg-[#d4af37]/10 blur-[1px]" />

      {particles.map((particle) => (
        <motion.span
          key={`${particle.left}-${particle.top}`}
          className="pointer-events-none absolute z-20 h-1.5 w-1.5 rounded-full bg-[#d4af37]/80 shadow-[0_0_14px_rgba(212,175,55,0.7)]"
          style={{ left: particle.left, top: particle.top }}
          animate={{ y: [0, -14, 0], opacity: [0.25, 0.95, 0.25] }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      ))}

      {jasminePetals.map((petal) => (
        <motion.span
          key={`${petal.left}-${petal.top}`}
          className="pointer-events-none absolute z-20 h-3 w-2.5 rounded-full bg-[#fff6e3]/60 shadow-[0_0_8px_rgba(255,246,227,0.35)]"
          style={{ left: petal.left, top: petal.top }}
          animate={{ x: [0, 8, -6, 0], y: [0, -12, -22, -34], rotate: [0, 12, -10, 0], opacity: [0.08, 0.3, 0.16, 0.08] }}
          transition={{ duration: petal.duration, delay: petal.delay, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
      ))}

      <Lamp side="left" />
      <Lamp side="right" />
      <Lotus side="left" />
      <Lotus side="right" />

      <div className="relative z-30 flex min-h-screen items-center justify-center px-4 py-10 sm:px-6 sm:py-16">
        <motion.div
          className="w-full max-w-3xl text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        >
          <div className="mx-auto mb-5 flex justify-center">
            <ImageOrPlaceholder
              src="/images/logo.png"
              alt="Academy Logo"
              sizeClass="h-20 w-20 md:h-24 md:w-24"
              fallbackLabel="Academy Logo"
            />
          </div>

          <h1
  className="text-xl font-bold leading-tight text-[#F7E7A5] drop-shadow-[0_0_20px_rgba(212,175,55,0.7)] sm:text-2xl md:text-5xl"
  style={{
    fontFamily: "Samarkan, serif",
  }}
>
  NRITTYA VIHAR ACADEMY OF DANCE
</h1>
          <p className="mt-2 text-xs tracking-[0.14em] text-[#d8c8a0] sm:text-sm sm:tracking-[0.18em] md:text-base" style={{ fontFamily: '"Cormorant Garamond", serif' }}>
            Hosaroad, Bengaluru
          </p>

          <p className="mt-7 text-base tracking-[0.14em] text-[#d4af37] sm:text-lg sm:tracking-[0.18em] md:mt-10 md:text-xl" style={{ fontFamily: '"Cormorant Garamond", serif' }}>
            Proudly Presents
          </p>
          <h1
  className="mt-5 text-lg font-semibold uppercase tracking-[0.1em] text-[#f8f1e6] sm:text-xl sm:tracking-[0.17em] md:mt-8 md:text-3xl"
  style={{ fontFamily: '"Cinzel", "Times New Roman", serif' }}
>
  THE BHARATHANATYAM ARANGETRAM
</h1>

          
          <p className="mt-7 text-base italic text-[#e3d3b0] md:text-lg" style={{ fontFamily: '"Cormorant Garamond", serif' }}>
            of
          </p>

          <div className="mt-6 w-full">
            <div className="mx-auto flex w-full min-w-0 flex-row items-start justify-center gap-2 sm:gap-4 md:gap-5">
              <div className="flex w-[8.5rem] min-w-0 flex-col items-center sm:w-44 md:w-[14rem]">
                <ImageOrPlaceholder
                  src="/images/harshawardini.jpg"
                  alt="Harshawardini P"
                  sizeClass="h-28 w-28 sm:h-32 sm:w-32 md:h-40 md:w-40"
                  fallbackLabel="Harshawardini P"
                />
                <p className="mt-3 break-words text-sm tracking-[0.08em] text-[#f5efe6] sm:text-base sm:tracking-[0.12em] md:text-2xl md:tracking-[0.15em]" style={{ fontFamily: '"Cinzel", "Times New Roman", serif' }}>
                  HARSHAWARDINI 
                </p>
              </div>

              <p className="shrink-0 self-center pt-1 text-lg text-[#d4af37] sm:text-xl md:pt-10 md:text-2xl" style={{ fontFamily: '"Cormorant Garamond", serif' }}>
                &amp;
              </p>

              <div className="flex w-[8.5rem] min-w-0 flex-col items-center sm:w-44 md:w-[14rem]">
                <ImageOrPlaceholder
                  src="/images/rakshitha.jpg"
                  alt="Rakshitha"
                  sizeClass="h-28 w-28 sm:h-32 sm:w-32 md:h-40 md:w-40"
                  fallbackLabel="Rakshitha"
                />
                <p className="mt-3 break-words text-sm tracking-[0.08em] text-[#f5efe6] sm:text-base sm:tracking-[0.12em] md:text-2xl md:tracking-[0.15em]" style={{ fontFamily: '"Cinzel", "Times New Roman", serif' }}>
                  RAKSHITHA
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-2 text-[#d4af37]/70" aria-hidden="true">
            <span className="h-px w-8 bg-current" />
            <span className="text-xs">✦</span>
            <span className="h-px w-8 bg-current" />
          </div>

          <div className="mt-4 flex flex-col items-center">
            <ImageOrPlaceholder
              src="/images/swathi.png"
              alt="Guru Smt. Swathi Sridharan"
              sizeClass="h-28 w-28 md:h-36 md:w-36"
              fallbackLabel="Guru Smt. Swathi Sridharan"
              unoptimized
              objectPosition="center 15%"
            />
          </div>
          <p className="mt-8 text-base text-[#e3d3b0] md:text-lg" style={{ fontFamily: '"Cormorant Garamond", serif' }}>
            Disciples of
          </p>

          <p className="mt-3 text-lg text-[#d4af37] md:text-2xl" style={{ fontFamily: '"Cormorant Garamond", serif' }}>
            Guru
          </p>
          <p className="mt-1 text-xl text-[#f4ebdb] md:text-3xl" style={{ fontFamily: '"Cinzel", "Times New Roman", serif' }}>
            Smt. Swathi Sridharan 
          </p>

          <motion.div
            className="mx-auto mt-8 max-w-2xl rounded-2xl border border-[#d4af37]/30 bg-[#2b0a12]/50 px-5 py-4 backdrop-blur-[1px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
          >
            <p className="text-base text-[#f0dfbf] md:text-xl" style={{ fontFamily: '"Cormorant Garamond", serif' }}>
              ನೃತ್ಯವು ಭಾವ, ಭಕ್ತಿ ಮತ್ತು ಸಂಸ್ಕೃತಿಯ ಸಂಗಮ
            </p>
            <p className="mt-2 text-xs tracking-[0.08em] text-[#dfca9a] md:text-sm" style={{ fontFamily: '"Cormorant Garamond", serif' }}>
              Dance is the union of emotion, devotion, and culture.
            </p>
          </motion.div>

          <motion.div
            className="mt-10 flex flex-col items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.25, duration: 0.9 }}
          >
            <p className="text-sm uppercase tracking-[0.16em] text-[#d4af37] md:text-base" style={{ fontFamily: '"Cinzel", "Times New Roman", serif' }}>
              ✨ Experience the Journey ✨
            </p>
            <motion.div
              className="mt-2 h-10 w-6 rounded-full border border-[#d4af37]/70"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            >
              <div className="mx-auto mt-2 h-2 w-2 rounded-full bg-[#d4af37]" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-0 z-50 overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 w-1/2 border-r-2 border-[#d4af37]/85 bg-[#5f0f1e] shadow-[20px_0_60px_rgba(0,0,0,0.55)]"
          initial={{ x: 0 }}
          animate={{ x: "-100%" }}
          transition={{ duration: 2, ease: [0.35, 0.12, 0.15, 1] }}
        >
          <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.08),rgba(255,255,255,0.08)_12px,rgba(0,0,0,0.08)_12px,rgba(0,0,0,0.08)_28px)]" />
          <div className="absolute inset-y-0 right-0 w-2 bg-[#d4af37]/90" />
        </motion.div>
        <motion.div
          className="absolute inset-y-0 right-0 w-1/2 border-l-2 border-[#d4af37]/85 bg-[#5f0f1e] shadow-[-20px_0_60px_rgba(0,0,0,0.55)]"
          initial={{ x: 0 }}
          animate={{ x: "100%" }}
          transition={{ duration: 2, ease: [0.35, 0.12, 0.15, 1] }}
        >
          <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.08),rgba(255,255,255,0.08)_12px,rgba(0,0,0,0.08)_12px,rgba(0,0,0,0.08)_28px)]" />
          <div className="absolute inset-y-0 left-0 w-2 bg-[#d4af37]/90" />
        </motion.div>
      </div>
    </section>
  );
}
