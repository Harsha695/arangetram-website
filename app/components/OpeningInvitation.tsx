"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import WelcomeExperience from "./WelcomeExperience";

type OpeningInvitationProps = {
  onEnter: () => void;
};

const particles = Array.from({ length: 12 }, (_, index) => ({
  id: index,
  x: ((index * 47) % 180) - 90,
  y: ((index * 71) % 150) - 75,
  delay: index * 0.04,
}));

export default function OpeningInvitation({ onEnter }: OpeningInvitationProps) {
  const reduceMotion = useReducedMotion();
  const [isOpening, setIsOpening] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const openingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (openingTimer.current) window.clearTimeout(openingTimer.current);
  }, []);

  const openInvitation = () => {
    if (isOpening) return;

    setIsOpening(true);
    openingTimer.current = window.setTimeout(() => setIsOpen(true), reduceMotion ? 80 : 1300);
  };

  if (isOpen) {
    return <WelcomeExperience onEnter={onEnter} />;
  }

  return (
    <section className="relative isolate flex min-h-svh overflow-x-hidden bg-[#26080d] px-3 py-6 text-[#fff3d3] sm:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(249,194,83,0.18),transparent_28%),radial-gradient(circle_at_18%_82%,rgba(153,32,52,0.4),transparent_42%),linear-gradient(135deg,#160407,#4a1019_52%,#210509)]" />
      <div className="absolute inset-0 opacity-35 [background-image:radial-gradient(rgba(255,225,148,0.35)_1px,transparent_1px)] [background-size:24px_24px]" />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[19rem] w-[19rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#eabf66]/15 sm:h-[32rem] sm:w-[32rem]"
        animate={isOpening && !reduceMotion ? { scale: 1.18, opacity: 0 } : { opacity: 0.5 }}
        transition={{ duration: reduceMotion ? 0.1 : 1.15, ease: "easeOut" }}
      >
        <div className="absolute inset-7 rounded-full border border-dashed border-[#f7d789]/25 sm:inset-12" />
      </motion.div>

      <motion.button
        type="button"
        onClick={openInvitation}
        className="relative z-10 m-auto h-[min(29rem,calc(100svh-3rem))] w-[min(22rem,calc(100vw-24px))] max-h-[32rem] max-w-md overflow-hidden rounded-sm border border-[#e8c26b]/80 bg-[linear-gradient(135deg,#4d0d17,#7c1d25_46%,#3a0810)] text-left shadow-[0_24px_90px_rgba(0,0,0,0.65),0_0_42px_rgba(212,175,55,0.15),inset_0_0_30px_rgba(255,223,140,0.08)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f6d77e] sm:h-[32rem] sm:w-[25rem]"
        aria-label="Open invitation"
        animate={isOpening ? { scale: 1.02, opacity: 0 } : { opacity: 1 }}
        transition={{ duration: reduceMotion ? 0.1 : 1.25, ease: [0.25, 0.8, 0.35, 1] }}
      >
        <div className="pointer-events-none absolute inset-2 border border-[#e8c26b]/35" />
        <div className="pointer-events-none absolute inset-5 border border-[#e8c26b]/20" />
        <div className="pointer-events-none absolute left-1/2 top-8 h-20 w-20 -translate-x-1/2 rounded-full border border-[#e8c26b]/55 bg-[#d4af37]/10 shadow-[0_0_30px_rgba(212,175,55,0.2)] sm:top-10 sm:h-24 sm:w-24" />
        <div className="pointer-events-none absolute left-1/2 top-12 h-12 w-12 -translate-x-1/2 rounded-full border-[10px] border-[#d4af37]/50 sm:top-14" />

        <motion.div
          className="absolute inset-y-0 left-0 w-1/2 origin-left border-r border-[#e8c26b]/70 bg-[linear-gradient(90deg,#3a0810,#7c1d25_70%,#9a3a31)] shadow-[inset_-12px_0_20px_rgba(0,0,0,.38)]"
          animate={isOpening ? { rotateY: -108, opacity: 0.82 } : { rotateY: 0 }}
          transition={{ duration: reduceMotion ? 0.1 : 1.15, ease: [0.25, 0.8, 0.35, 1] }}
          style={{ perspective: 900 }}
        />
        <motion.div
          className="absolute inset-y-0 right-0 w-1/2 origin-right border-l border-[#e8c26b]/70 bg-[linear-gradient(270deg,#3a0810,#7c1d25_70%,#9a3a31)] shadow-[inset_12px_0_20px_rgba(0,0,0,.38)]"
          animate={isOpening ? { rotateY: 108, opacity: 0.82 } : { rotateY: 0 }}
          transition={{ duration: reduceMotion ? 0.1 : 1.15, ease: [0.25, 0.8, 0.35, 1] }}
          style={{ perspective: 900 }}
        />

        <div className="relative z-10 flex h-full flex-col items-center justify-end px-6 pb-9 text-center sm:pb-11">
          <p className="font-serif text-[0.65rem] uppercase tracking-[0.34em] text-[#e8c26b] sm:text-xs sm:tracking-[0.42em]">
            Nrittya Vihar Academy of Dance
          </p>
          <div className="my-5 flex items-center gap-3 text-[#e8c26b]/80">
            <span className="h-px w-10 bg-current sm:w-14" />
            <span>✦</span>
            <span className="h-px w-10 bg-current sm:w-14" />
          </div>
          <span className="font-serif text-sm tracking-[0.22em] text-[#fff0c7] sm:text-base">OPEN INVITATION</span>
          <span className="mt-3 font-serif text-xs italic text-[#e8c26b]/85">Tap to Open</span>
        </div>
      </motion.button>

      {isOpening && !reduceMotion && particles.map((particle) => (
        <motion.i
          key={particle.id}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-20 h-1.5 w-1.5 rounded-full bg-[#ffe39a] shadow-[0_0_10px_rgba(255,215,113,0.9)]"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ x: particle.x, y: particle.y, opacity: [0, 1, 0], scale: [0, 1, 0.4] }}
          transition={{ duration: 0.9, delay: particle.delay, ease: "easeOut" }}
        />
      ))}
    </section>
  );
}
