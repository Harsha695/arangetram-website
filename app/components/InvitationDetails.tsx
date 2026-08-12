"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const cinzel = '"Cinzel", "Times New Roman", serif';
const cormorant = '"Cormorant Garamond", serif';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: "easeOut" as const, delay },
  }),
};

const cards = [
  {
    icon: "📅",
    label: "DATE",
    primary: "Sunday",
    secondary: "23 August 2026",
  },
  {
    icon: "🕘",
    label: "TIME",
    primary: "5:00 PM onwards",
    secondary: null,
  },
  {
    icon: "📍",
    label: "VENUE",
    primary: "S-VYASA University",
    secondary: "Bengaluru",
  },
];

const particles = [
  { left: "10%", top: "18%", delay: 0, duration: 5.8 },
  { left: "22%", top: "62%", delay: 0.7, duration: 6.4 },
  { left: "38%", top: "34%", delay: 1.3, duration: 5.5 },
  { left: "52%", top: "78%", delay: 0.5, duration: 6.2 },
  { left: "66%", top: "28%", delay: 1.6, duration: 5.9 },
  { left: "78%", top: "68%", delay: 0.9, duration: 6.6 },
  { left: "90%", top: "42%", delay: 1.1, duration: 5.7 },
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
        <div className="absolute inset-y-0 flex w-full flex-col items-center justify-center gap-16 opacity-70">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={`${side}-arch-${idx}`}
              className="h-8 w-5 rounded-t-full border border-b-0 border-[#d4af37]/40 bg-[#d4af37]/8"
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-[repeating-linear-gradient(180deg,rgba(212,175,55,0.16),rgba(212,175,55,0.16)_2px,transparent_2px,transparent_12px)]" />
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(212,175,55,0.06),rgba(212,175,55,0.06)_1px,transparent_1px,transparent_8px)]" />
      </div>
    </div>
  );
}

function InvitationOrnament({ position }: { position: "top" | "bottom" }) {
  const posClass = position === "top" ? "top-6 md:top-10" : "bottom-6 md:bottom-10";

  return (
    <div
      className={`pointer-events-none absolute left-1/2 z-10 w-full max-w-xl -translate-x-1/2 px-8 ${posClass}`}
      aria-hidden="true"
    >
      <div className="flex items-center justify-center gap-3">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#d4af37]/50 to-[#d4af37]/20" />
        <div className="relative flex items-center gap-2">
          <div className="h-2 w-2 rotate-45 border border-[#d4af37]/70 bg-[#5f3a17]/60" />
          <div className="h-3 w-3 rounded-full border border-[#d4af37]/80 bg-[#d4af37]/15 shadow-[0_0_10px_rgba(212,175,55,0.35)]" />
          <div className="h-1.5 w-6 rounded-full bg-[#d4af37]/40" />
          <div className="h-3 w-3 rounded-full border border-[#d4af37]/80 bg-[#d4af37]/15 shadow-[0_0_10px_rgba(212,175,55,0.35)]" />
          <div className="h-2 w-2 rotate-45 border border-[#d4af37]/70 bg-[#5f3a17]/60" />
        </div>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#d4af37]/50 to-[#d4af37]/20" />
      </div>
    </div>
  );
}

function LotusDivider() {
  return (
    <motion.div
      className="relative mx-auto my-10 flex items-center justify-center gap-4 md:my-14"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={fadeUp}
      custom={0.2}
    >
      <div className="pointer-events-none absolute h-16 w-28 rounded-full bg-[#d4af37]/15 blur-2xl" />
      <div className="h-px w-20 bg-gradient-to-r from-transparent via-[#d4af37]/30 to-[#d4af37]/70 md:w-32" />
      <div className="relative h-14 w-24">
        <div className="absolute inset-0 rounded-full bg-[#d4af37]/20 blur-xl" />
        <div className="absolute left-10 top-1 h-10 w-4 rounded-t-full bg-gradient-to-t from-[#b98537] to-[#d4af37]/90 shadow-[0_0_16px_rgba(212,175,55,0.5)]" />
        <div className="absolute left-6 top-2 h-9 w-4 -rotate-[26deg] rounded-t-full bg-[#d4af37]/65" />
        <div className="absolute left-14 top-2 h-9 w-4 rotate-[26deg] rounded-t-full bg-[#d4af37]/65" />
        <div className="absolute left-3 top-4 h-7 w-4 -rotate-[45deg] rounded-t-full bg-[#d4af37]/45" />
        <div className="absolute left-17 top-4 h-7 w-4 rotate-[45deg] rounded-t-full bg-[#d4af37]/45" style={{ left: "4.25rem" }} />
        <div className="absolute left-0 top-5 h-6 w-4 -rotate-[60deg] rounded-t-full bg-[#d4af37]/30" />
        <div className="absolute left-[5.5rem] top-5 h-6 w-4 rotate-[60deg] rounded-t-full bg-[#d4af37]/30" />
        <div className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#d4af37]/80 shadow-[0_0_10px_rgba(212,175,55,0.6)]" />
      </div>
      <div className="h-px w-20 bg-gradient-to-l from-transparent via-[#d4af37]/30 to-[#d4af37]/70 md:w-32" />
    </motion.div>
  );
}

function DetailCard({
  icon,
  label,
  primary,
  secondary,
  index,
}: {
  icon: string;
  label: string;
  primary: string;
  secondary: string | null;
  index: number;
}) {
  return (
    <motion.div
      className="group relative overflow-hidden rounded-2xl border border-[#d4af37]/50 bg-gradient-to-b from-[#3a1220]/80 via-[#2b0a12]/90 to-[#1f0710]/95 px-6 py-9 text-center shadow-[0_8px_32px_rgba(0,0,0,0.45),0_0_24px_rgba(212,175,55,0.12),inset_0_1px_0_rgba(212,175,55,0.15)] backdrop-blur-[2px] transition-all duration-500 hover:border-[#d4af37]/70 hover:shadow-[0_12px_40px_rgba(0,0,0,0.5),0_0_36px_rgba(212,175,55,0.22),inset_0_1px_0_rgba(212,175,55,0.25)]"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      variants={fadeUp}
      custom={0.15 * index}
    >
      <div className="pointer-events-none absolute inset-[3px] rounded-[0.85rem] border border-[#d4af37]/20 shadow-[inset_0_0_20px_rgba(212,175,55,0.06)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.14),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04)_0%,transparent_40%,rgba(0,0,0,0.15)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.1),transparent_65%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <CornerOrnament position="tl" />
      <CornerOrnament position="tr" />
      <CornerOrnament position="bl" />
      <CornerOrnament position="br" />
      <div className="relative">
        <span className="text-2xl drop-shadow-[0_0_8px_rgba(212,175,55,0.3)] md:text-3xl" role="img" aria-hidden="true">
          {icon}
        </span>
        <p
          className="mt-4 text-xs uppercase tracking-[0.28em] text-[#d4af37] md:text-sm"
          style={{ fontFamily: cinzel }}
        >
          {label}
        </p>
        <p
          className="mt-4 text-xl text-[#f8f5ee] md:text-2xl"
          style={{ fontFamily: cormorant }}
        >
          {primary}
        </p>
        {secondary && (
          <p
            className="mt-2 text-base tracking-[0.06em] text-[#d8c8a0] md:text-lg"
            style={{ fontFamily: cormorant }}
          >
            {secondary}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export default function InvitationDetails() {
  return (
    <section className="relative overflow-hidden bg-[#2B0A12] px-6 py-20 text-[#f8f5ee] md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.14),rgba(43,10,18,0.92)_55%,rgba(43,10,18,1)_100%)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.18)_0%,rgba(212,175,55,0.06)_35%,transparent_70%)] blur-sm md:h-[44rem] md:w-[44rem]" />

      {particles.map((particle) => (
        <motion.span
          key={`${particle.left}-${particle.top}`}
          className="pointer-events-none absolute z-10 h-1.5 w-1.5 rounded-full bg-[#d4af37]/70 shadow-[0_0_12px_rgba(212,175,55,0.6)]"
          style={{ left: particle.left, top: particle.top }}
          animate={{ y: [0, -12, 0], opacity: [0.2, 0.85, 0.2] }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      ))}

      <TempleBorder side="left" />
      <TempleBorder side="right" />
      <InvitationOrnament position="top" />
      <InvitationOrnament position="bottom" />

      <div className="pointer-events-none absolute bottom-0 left-0 z-10 h-36 w-36 rounded-tr-[5rem] border-t border-r border-[#d4af37]/30 bg-[#d4af37]/10 shadow-[inset_0_0_20px_rgba(212,175,55,0.08)]" />
      <div className="pointer-events-none absolute bottom-0 right-0 z-10 h-36 w-36 rounded-tl-[5rem] border-t border-l border-[#d4af37]/30 bg-[#d4af37]/10 shadow-[inset_0_0_20px_rgba(212,175,55,0.08)]" />

      <div className="relative z-20 mx-auto max-w-4xl">
        <motion.div
          className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl border border-[#d4af37]/40 bg-[#2b0a12]/60 px-6 py-12 shadow-[0_0_60px_rgba(212,175,55,0.12),inset_0_1px_0_rgba(212,175,55,0.12)] backdrop-blur-[2px] md:px-12 md:py-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          custom={0}
        >
          <div className="pointer-events-none absolute inset-[6px] rounded-[1.35rem] border border-[#d4af37]/15" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.1),transparent_50%)]" />
          <CornerOrnament position="tl" />
          <CornerOrnament position="tr" />
          <CornerOrnament position="bl" />
          <CornerOrnament position="br" />
          <motion.p
            className="text-center text-xl text-[#f0dfbf] md:text-2xl"
            style={{ fontFamily: cormorant }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0.1}
          >
            ಸಾದರ ಆಹ್ವಾನ
          </motion.p>

          <motion.p
            className="relative mt-8 text-center text-lg tracking-[0.18em] text-[#d4af37] md:mt-10 md:text-xl"
            style={{ fontFamily: cormorant }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0.15}
          >
            Cordially Invites You
          </motion.p>

          <motion.p
            className="mt-7 text-center text-base italic text-[#e3d3b0] md:text-lg"
            style={{ fontFamily: cormorant }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0.2}
          >
            to grace the
          </motion.p>

          <motion.h2
            className="mt-6 text-center text-xl font-semibold uppercase tracking-[0.17em] text-[#f8f1e6] md:mt-8 md:text-3xl"
            style={{ fontFamily: cinzel }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0.25}
          >
            THE BHARATHANATYAM ARANGETRAM
          </motion.h2>

          <motion.p
            className="mt-7 text-center text-2xl uppercase tracking-[0.15em] text-[#f5efe6] md:text-4xl"
            style={{ fontFamily: cinzel }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0.35}
          >
            Kum HARSHAWARDINI P
          </motion.p>

          <motion.p
            className="mt-3 text-center text-xl text-[#d4af37] md:text-2xl"
            style={{ fontFamily: cormorant }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0.38}
          >
            &amp;
          </motion.p>

          <motion.p
            className="mt-3 text-center text-2xl uppercase tracking-[0.15em] text-[#f5efe6] md:text-4xl"
            style={{ fontFamily: cinzel }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0.4}
          >
           Kum RAKSHITHA N
          </motion.p>

          <motion.div
            className="relative mx-auto mt-7 w-52 overflow-hidden rounded-2xl border border-[#d4af37]/70 bg-[#2b0a12]/70 p-1 shadow-[0_0_25px_rgba(212,175,55,0.28)] md:mt-9 md:w-64 md:rounded-3xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0.43}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[0.85rem] md:rounded-[1.35rem]">
              <Image
                src="/images/duo.jpg"
                alt="Harshawardini P and Rakshitha"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 13rem, 16rem"
              />
            </div>
          </motion.div>

          <motion.p
            className="mt-8 text-center text-base text-[#e3d3b0] md:text-lg"
            style={{ fontFamily: cormorant }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0.45}
          >
            Disciples of
          </motion.p>

          <motion.p
            className="mt-1 text-center text-xl text-[#f4ebdb] md:text-3xl"
            style={{ fontFamily: cinzel }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0.5}
          >
            Guru Smt Swathi Sridharan
          </motion.p>
        </motion.div>

        <LotusDivider />

        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {cards.map((card, index) => (
            <DetailCard key={card.label} {...card} index={index} />
          ))}
        </div>

        <motion.div
          className="mx-auto mt-12 max-w-2xl text-center md:mt-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={fadeUp}
          custom={0.25}
        >
          <div className="flex items-center justify-center gap-3 text-[#d4af37]/70" aria-hidden="true">
            <span className="h-px w-16 bg-current md:w-24" />
            <span className="text-sm">✦</span>
            <span className="h-px w-16 bg-current md:w-24" />
          </div>

          <p className="mt-8 text-xl text-[#f0dfbf] md:text-2xl" style={{ fontFamily: cormorant }}>
            With warm regards,
          </p>

          <div className="mt-7">
            <p className="text-lg text-[#f8f1e6] md:text-2xl" style={{ fontFamily: cinzel }}>
              Sri Punithaveera &amp; Smt. Shashirekha
            </p>
            <p className="mt-2 text-base italic text-[#d8c8a0] md:text-lg" style={{ fontFamily: cormorant }}>
              Parents of Harshawardini P
            </p>
          </div>

          <div className="my-7 text-[#d4af37]/75" aria-hidden="true">✦</div>

          <div>
            <p className="text-lg text-[#f8f1e6] md:text-2xl" style={{ fontFamily: cinzel }}>
              Sri Nagendra Swamy &amp; Smt. Ambika
            </p>
            <p className="mt-2 text-base italic text-[#d8c8a0] md:text-lg" style={{ fontFamily: cormorant }}>
              Parents of Rakshitha N
            </p>
          </div>

          <div className="my-7 flex items-center justify-center gap-3 text-[#d4af37]/70" aria-hidden="true">
            <span className="h-px w-10 bg-current md:w-16" />
            <span className="text-sm">✦</span>
            <span className="h-px w-10 bg-current md:w-16" />
          </div>

          <div>
            <p className="text-lg text-[#f8f1e6] md:text-2xl" style={{ fontFamily: cinzel }}>
              Nrittya Vihar Academy of Dance Family
            </p>
            <p className="mt-2 text-base italic text-[#d8c8a0] md:text-lg" style={{ fontFamily: cormorant }}>
              cordially invites you to grace this memorable occasion
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
