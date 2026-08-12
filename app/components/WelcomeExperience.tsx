"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useRef, useState } from "react";

type WelcomeExperienceProps = {
  /** Called after the invitation has completed its journey. */
  onEnter: () => void;
};

type Phase =
  | "invitation"
  | "rolling"
  | "flight"
  | "flash"
  | "blessing"
  | "curtains-closing"
  | "welcome"
  | "curtains-opening";

const noMessages = [
  "You can't miss all the dancing! 💃",
  "We will be happy to see you there. 😊",
];

const petals = Array.from({ length: 14 }, (_, index) => ({
  id: index,
  left: `${(index * 19 + 7) % 96}%`,
  delay: (index % 6) * 0.28,
  duration: 4.7 + (index % 4) * 0.65,
  size: 12 + (index % 3) * 5,
}));

const particles = Array.from({ length: 28 }, (_, index) => ({
  id: index,
  x: ((index * 47) % 220) - 110,
  y: ((index * 71) % 180) - 90,
  delay: (index % 7) * 0.04,
}));

const stickers = ["🪔", "🌸", "🦚", "💃", "🎭", "🎶", "🔔", "✨"];

const wait = (milliseconds: number) =>
  new Promise<void>((resolve) => window.setTimeout(resolve, milliseconds));

export default function WelcomeExperience({ onEnter }: WelcomeExperienceProps) {
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("invitation");
  const [isNoModalOpen, setIsNoModalOpen] = useState(false);
  const [noMessage, setNoMessage] = useState(noMessages[0]);
  const [leftLampLit, setLeftLampLit] = useState(false);
  const [rightLampLit, setRightLampLit] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const bellAudioRef = useRef<HTMLAudioElement>(null);

  const enterCelebration = useCallback(async () => {
    if (phase !== "invitation") return;

    setLeftLampLit(true);
    await wait(reduceMotion ? 60 : 420);
    setRightLampLit(true);
    bellAudioRef.current?.play().catch(() => undefined);
    await wait(reduceMotion ? 60 : 360);
    setPhase("rolling");
    await wait(reduceMotion ? 150 : 1100);
    setPhase("flight");
    await wait(reduceMotion ? 180 : 2800);
    setPhase("flash");
    await wait(reduceMotion ? 80 : 950);
    setPhase("blessing");
    await wait(reduceMotion ? 100 : 2000);
    setPhase("curtains-closing");
    await wait(reduceMotion ? 100 : 1000);
    setPhase("welcome");
    await wait(reduceMotion ? 100 : 1000);
    setPhase("curtains-opening");
    await wait(reduceMotion ? 120 : 1800);
    onEnter();
  }, [onEnter, phase, reduceMotion]);

  const declineInvitation = () => {
    const alternatives = noMessages.filter((message) => message !== noMessage);
    setNoMessage(alternatives[Math.floor(Math.random() * alternatives.length)]);
    setIsNoModalOpen(true);
  };

  return (
    <section
      aria-label="Arangetram welcome invitation"
      className="relative isolate min-h-svh overflow-x-hidden bg-[#26080d] px-3 py-4 text-[#fff3d3] sm:px-8 sm:py-7"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_26%,rgba(249,194,83,0.26),transparent_26%),radial-gradient(circle_at_20%_80%,rgba(153,32,52,0.45),transparent_40%),linear-gradient(135deg,#160407,#4a1019_52%,#210509)]" />
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,225,148,0.42)_1px,transparent_1px)] [background-size:24px_24px]" />
      {/* Add public/audio/temple-bell.mp3 when the final licensed bell recording is ready. */}
      <audio ref={bellAudioRef} muted={isMuted} preload="none" aria-hidden="true">
        <source src="/audio/temple-bell.mp3" type="audio/mpeg" />
      </audio>
      <button
        type="button"
        onClick={() => setIsMuted((muted) => !muted)}
        className="absolute right-3 top-3 z-40 rounded-full border border-[#eac36d]/55 bg-[#350b12]/70 px-2.5 py-1.5 text-[0.65rem] font-serif tracking-[0.08em] text-[#ffeab5] backdrop-blur transition hover:bg-[#6f211f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6d77e] sm:right-4 sm:top-4 sm:px-3 sm:py-2 sm:text-xs sm:tracking-[0.12em]"
        aria-label={isMuted ? "Unmute temple bell" : "Mute temple bell"}
      >
        {isMuted ? "Bell muted" : "Bell on"}
      </button>

      <div className="pointer-events-none absolute inset-x-2 bottom-[3vh] z-10 flex scale-75 justify-between origin-bottom sm:inset-x-[10%] sm:bottom-[8vh] sm:scale-100" aria-hidden="true">
        {[leftLampLit, rightLampLit].map((isLit, index) => (
          <div key={index} className="relative grid justify-items-center">
            <motion.div
              className="absolute -top-10 h-14 w-10 rounded-full bg-[#ffcf58]/45 blur-lg"
              animate={isLit && !reduceMotion ? { opacity: [0.42, 0.68, 0.48], scale: [0.9, 1.08, 0.94] } : { opacity: isLit ? 0.5 : 0 }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -top-8 h-10 w-5 rounded-[55%_45%_60%_40%] bg-gradient-to-t from-[#e99828] via-[#fff0a3] to-[#fffbe3] shadow-[0_0_12px_rgba(255,207,88,0.9)]"
              animate={isLit && !reduceMotion ? { scaleY: [0.9, 1.06, 0.94], x: [0, 0.7, -0.4] } : { opacity: isLit ? 1 : 0, scaleY: 0.9 }}
              transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="relative mt-2 h-6 w-20 rounded-[50%] border border-[#f1ca68]/90 bg-[radial-gradient(ellipse_at_center,#f7d16e_0%,#be7922_48%,#6d3912_100%)] shadow-[0_5px_12px_rgba(0,0,0,.45),inset_0_2px_3px_rgba(255,240,177,.65)]">
              <div className="absolute left-1/2 top-1 h-2 w-10 -translate-x-1/2 rounded-full bg-[#5b2d0d]/85" />
              <div className="absolute left-1/2 top-0 h-2 w-3 -translate-x-1/2 rounded-full bg-[#2f1508]" />
            </div>
            <div className="relative -mt-1 h-3 w-14 rounded-b-full border-x border-b border-[#e4ad42]/75 bg-gradient-to-b from-[#d99b31] to-[#865016]" />
            <div className="relative -mt-1 h-20 w-5 rounded-full border-x border-[#f1ca68]/65 bg-gradient-to-r from-[#704015] via-[#e8b64c] to-[#774316] shadow-[inset_1px_0_2px_rgba(255,239,170,.55)]">
              <div className="absolute left-1/2 top-5 h-3 w-8 -translate-x-1/2 rounded-full border border-[#eac15e]/70 bg-[#9a5c1c]" />
              <div className="absolute left-1/2 top-12 h-2 w-7 -translate-x-1/2 rounded-full bg-[#f0c561]/70" />
            </div>
            <div className="relative -mt-1 h-4 w-12 rounded-[50%] border border-[#e8b44a]/80 bg-[radial-gradient(ellipse_at_center,#efc45d_0%,#a86620_58%,#6b3913_100%)]" />
            <div className="relative -mt-1 h-5 w-24 rounded-[50%] border border-[#efc966]/85 bg-[radial-gradient(ellipse_at_center,#f3cf71_0%,#b87524_52%,#633311_100%)] shadow-[0_5px_10px_rgba(0,0,0,.4),inset_0_2px_3px_rgba(255,239,169,.5)]" />
            <div className="relative -mt-1 h-3 w-28 rounded-[50%] border border-[#c98a2b]/80 bg-gradient-to-b from-[#c98a2b] to-[#6d3913]" />
          </div>
        ))}
      </div>

      {/* A quiet temple skyline keeps the atmosphere sacred without relying on imagery. */}
      <div className="absolute inset-x-0 bottom-0 h-[29vh] opacity-70" aria-hidden="true">
        <div className="absolute inset-x-0 bottom-0 h-16 bg-[#100306]" />
        <div className="absolute bottom-16 left-[8%] h-32 w-24 border-x-[10px] border-[#6e351d] bg-[#21080b] shadow-[0_0_35px_rgba(238,173,66,0.18)] sm:left-[15%]" />
        <div className="absolute bottom-16 right-[8%] h-32 w-24 border-x-[10px] border-[#6e351d] bg-[#21080b] shadow-[0_0_35px_rgba(238,173,66,0.18)] sm:right-[15%]" />
        <div className="absolute bottom-16 left-1/2 h-28 w-44 -translate-x-1/2 bg-[#160407] [clip-path:polygon(0_100%,0_22%,19%_22%,19%_0,32%_0,32%_22%,68%_22%,68%_0,81%_0,81%_22%,100%_22%,100%_100%)]" />
      </div>

      <motion.div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 grid h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#eabf66]/20 opacity-50 sm:h-[33rem] sm:w-[33rem]"
        animate={phase === "invitation" || reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
      >
        <div className="h-[25rem] w-[25rem] rounded-full border border-dashed border-[#f7d789]/35" />
        <div className="absolute h-44 w-44 rounded-full border-[18px] border-[#b98632]/15" />
        <span className="absolute text-8xl text-[#d6a544]/20">☸</span>
        <span className="absolute -bottom-4 text-8xl text-[#d6a544]/20">🪷</span>
      </motion.div>

      {!reduceMotion && (
        <>
          {petals.map((petal) => (
            <motion.span
              key={petal.id}
              aria-hidden="true"
              className="absolute top-[-5%] text-pink-200/80"
              style={{ left: petal.left, fontSize: petal.size }}
              animate={{ y: ["0vh", "110vh"], x: [0, 38, -24, 16], rotate: [0, 120, 260] }}
              transition={{ duration: petal.duration, delay: petal.delay, repeat: Infinity, ease: "linear" }}
            >
              🌸
            </motion.span>
          ))}
          <motion.div
            aria-hidden="true"
            className="absolute bottom-[16%] left-[13%] h-32 w-40 rounded-full bg-stone-200/10 blur-3xl"
            animate={phase === "invitation" ? undefined : { x: [0, 100, 35], opacity: [0.08, 0.25, 0.08], scale: [0.8, 1.2, 0.95] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute bottom-[23%] right-[12%] h-24 w-52 rounded-full bg-stone-200/10 blur-3xl"
            animate={phase === "invitation" ? undefined : { x: [0, -90, -30], y: [0, -45, -5], opacity: [0.05, 0.23, 0.05] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />
        </>
      )}

      <div className="relative mx-auto flex min-h-[calc(100svh-2rem)] w-full max-w-xl items-center justify-center pb-28 pt-12 sm:min-h-[calc(100svh-3.5rem)] sm:pb-0 sm:pt-0">
        <motion.article
              key="invitation"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={phase === "invitation" ? { opacity: 1, y: 0, scale: 1, scaleY: 1 } : phase === "rolling" ? { scaleY: 0.08, opacity: 0, y: -20 } : { opacity: 0, scale: 0.94, y: -30, scaleY: 0.08 }}
              transition={phase === "invitation" ? { duration: reduceMotion ? 0 : 0.45, ease: "easeOut" } : { duration: reduceMotion ? 0.1 : 0.9, ease: "easeInOut" }}
              style={{ pointerEvents: phase === "invitation" ? "auto" : "none" }}
              className="relative w-[calc(100vw-24px)] max-w-xl overflow-hidden rounded-[2px] border border-[#e6be67] bg-[linear-gradient(90deg,#b77924,#f8e4ac_7%,#fff4d4_50%,#efd08b_93%,#a96c1e)] px-4 py-5 text-center text-[#5c1820] shadow-[0_24px_90px_rgba(0,0,0,0.65),inset_0_0_35px_rgba(132,70,13,0.28)] min-[400px]:px-5 min-[400px]:py-6 sm:w-full sm:px-12 sm:py-11"
            >
              <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-[#8d4e18] to-[#e4b75e]" />
              <div className="absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-[#8d4e18] to-[#e4b75e]" />
              <div className="pointer-events-none absolute inset-3 border border-[#a66a23]/55" />
              <div className="relative">
                <span className="text-3xl">🪔</span>
                <p className="mt-2 font-serif text-[0.65rem] font-bold tracking-[0.28em] text-[#8d571b] min-[400px]:tracking-[0.35em] sm:mt-4 sm:text-xs sm:tracking-[0.42em]">WELCOME</p>
                <p className="mt-3 font-serif text-base italic min-[400px]:text-lg sm:mt-5 sm:text-xl">You are cordially invited</p>
                <p className="mt-2 font-serif text-xs uppercase tracking-[0.12em] min-[400px]:text-sm sm:mt-3 sm:tracking-[0.17em]">to witness </p>
                <h1 className="samarkan mt-2 text-2xl leading-tight text-[#711b25] min-[400px]:text-3xl sm:mt-3 sm:text-4xl"> The Bharathanatyam Arangetram</h1>
                <p className="mt-3 font-serif text-xs uppercase tracking-[0.12em] min-[400px]:text-sm sm:mt-5 sm:tracking-[0.17em]">of</p>
                <p className="mt-2 font-serif text-xl font-semibold leading-snug min-[400px]:text-2xl sm:mt-3 sm:text-3xl"> Kum.Harshawardini P<br /><span className="text-sm text-[#a56b25] sm:text-base">&amp;</span><br />Kum.Rakshitha N</p>
                <div className="my-4 h-px bg-gradient-to-r from-transparent via-[#a66a23] to-transparent sm:my-7" />
                <p className="mx-auto max-w-sm font-serif text-sm leading-relaxed min-[400px]:text-base">Would you like to join us on this special occasion?</p>
                <div className="mt-5 flex flex-col justify-center gap-2.5 sm:mt-7 sm:gap-3 sm:flex-row">
                  <motion.button
                    type="button"
                    onClick={enterCelebration}
                    whileHover={reduceMotion ? undefined : { y: -4, scale: 1.025 }}
                    whileTap={{ scale: 0.97 }}
                    className="relative isolate min-h-11 overflow-hidden rounded-full bg-[#9b641d] px-10 py-3 font-serif font-bold tracking-[0.24em] text-[#fff5d5] shadow-[0_0_24px_rgba(202,151,54,0.72)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b3112]"
                  >
                    <motion.span className="absolute inset-y-0 -left-1/2 w-1/3 bg-white/35" animate={phase === "invitation" || reduceMotion ? undefined : { x: ["0%", "500%"] }} transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.5 }} />
                    <span className="relative">YES</span>
                  </motion.button>
                  <motion.button type="button" onClick={declineInvitation} whileHover={reduceMotion ? undefined : { y: -2, rotate: -1 }} whileTap={{ scale: 0.97 }} className="min-h-11 rounded-full border border-[#8b591d]/50 bg-white/20 px-10 py-3 font-serif font-semibold tracking-[0.2em] text-[#6c3718] backdrop-blur-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b3112]">NO</motion.button>
                </div>
              </div>
            </motion.article>

        <>
          {(phase === "flight" || phase === "flash") && (
            <motion.div className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: phase === "flight" ? 1 : 0 }} transition={{ duration: reduceMotion ? 0 : 0.7, ease: "easeInOut" }}>
              <motion.p className="absolute left-1/2 top-[16%] z-20 -translate-x-1/2 whitespace-nowrap font-serif text-sm tracking-[0.18em] text-[#ffe4a1] sm:text-base" initial={{ opacity: 0, y: 8 }} animate={{ opacity: [0, 1, 1, 0], y: [8, 0, 0, -8] }} transition={{ duration: reduceMotion ? 0 : 2.4 }}>Preparing the Celebration... <span className="text-[#ffd262]">✨</span></motion.p>
              {particles.map((particle) => <motion.i key={particle.id} aria-hidden="true" className={`absolute left-1/2 top-1/2 ${particle.id % 5 === 0 ? "h-3 w-2 rounded-[100%_0_100%_0] bg-pink-200" : particle.id % 3 === 0 ? "h-5 w-8 rounded-full bg-stone-200/20 blur-md" : "h-1.5 w-1.5 rounded-full bg-[#ffd66f]"}`} initial={{ opacity: 1 }} animate={{ x: particle.x, y: particle.y, opacity: 0, scale: [1, 2, 0] }} transition={{ duration: reduceMotion ? 0 : 1.35, delay: particle.delay }} />)}
              {stickers.map((sticker, index) => <motion.span key={sticker} aria-hidden="true" className="absolute left-1/2 top-1/2 text-2xl drop-shadow-lg" initial={{ opacity: 0, scale: 0 }} animate={{ opacity: [0, 1, 1, 0], x: (index - 3.5) * 53, y: [-35, -110 - (index % 3) * 25, -40], rotate: [0, index % 2 ? 24 : -24, 0], scale: [0, 1, 0.8] }} transition={{ duration: reduceMotion ? 0 : 2, delay: index * 0.1 }} >{sticker}</motion.span>)}
              <motion.div aria-hidden="true" className="absolute left-[11%] top-[70%] h-12 w-[62%] rounded-full bg-[#e1c8a2]/25 blur-2xl" initial={{ opacity: 0 }} animate={{ opacity: [0, 0.5, 0], x: [0, 90, 250] }} transition={{ duration: reduceMotion ? 0 : 2.6 }} />
              <motion.div aria-label="The invitation transforms into a glowing golden lotus" className="absolute left-[-12%] top-[66%] z-20 h-20 w-20" initial={{ opacity: 0, rotate: -18 }} animate={{ opacity: [0, 1, 1], x: ["0vw", "45vw", "61vw"], y: ["0vh", "-42vh", "-22vh"], rotate: [-18, -5, 8] }} transition={{ duration: reduceMotion ? 0 : 2.7, ease: [0.25, 0.8, 0.35, 1] }}>
                <motion.div className="absolute inset-3 rounded-sm border border-[#fff0ba] bg-[linear-gradient(135deg,#8b4d19,#fff1ba_48%,#9e611d)] shadow-[0_0_22px_rgba(255,205,84,.9)]" animate={{ opacity: [1, 1, 0], rotate: [0, 15, 45], scale: [1, 1.12, 0.2] }} transition={{ duration: reduceMotion ? 0 : 1.6, times: [0, 0.55, 1] }}>
                  <span className="absolute inset-x-0 top-1/2 h-px bg-[#8b4d19]/70" />
                </motion.div>
                <motion.div className="absolute inset-0" initial={{ opacity: 0, scale: 0.2 }} animate={{ opacity: [0, 0, 1], scale: [0.2, 0.2, 1] }} transition={{ duration: reduceMotion ? 0 : 1.6, times: [0, 0.52, 1] }}>
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((rotation) => <span key={rotation} className="absolute left-1/2 top-1/2 h-9 w-5 origin-bottom rounded-[100%_0_100%_0] bg-gradient-to-t from-[#b36e21] via-[#ffe494] to-[#fff9d6] shadow-[0_0_12px_rgba(255,220,119,.9)]" style={{ transform: `translate(-50%, -100%) rotate(${rotation}deg)` }} />)}
                  <span className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fff1a7] shadow-[0_0_20px_#ffda63]" />
                </motion.div>
              </motion.div>
            </motion.div>
          )}
          <motion.div aria-hidden="true" initial={{ opacity: 0, scale: 0.2 }} animate={phase === "flash" ? { opacity: 1, scale: 2.2 } : phase === "blessing" ? { opacity: 0, scale: 3 } : { opacity: 0, scale: 0.2 }} transition={{ duration: reduceMotion ? 0 : 0.9, ease: "easeOut" }} className="pointer-events-none fixed left-1/2 top-1/2 z-30 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#fff9d5_0%,#ffd36b_18%,rgba(230,166,51,.65)_35%,transparent_70%)]" />
          <motion.div key="blessing" className="pointer-events-none fixed inset-0 z-30 grid place-items-center bg-[radial-gradient(circle_at_center,rgba(224,169,64,.32),transparent_34%),linear-gradient(145deg,#30070d,#130306)] px-6 text-center" initial={{ opacity: 0 }} animate={{ opacity: phase === "flash" || phase === "blessing" || phase === "curtains-closing" ? 1 : 0, scale: phase === "flash" || phase === "blessing" ? 1 : 1.02 }} transition={{ duration: reduceMotion ? 0 : 0.7, ease: "easeInOut" }}>
              <motion.div className="absolute h-72 w-72 rounded-full border border-[#f4cd76]/25" animate={reduceMotion ? undefined : { rotate: 360, scale: [0.92, 1.08, 0.92] }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }} />
              {particles.slice(0, 14).map((particle) => <motion.i key={particle.id} className="absolute left-1/2 top-1/2 h-1 w-1 rounded-full bg-[#ffe89d]" animate={{ x: particle.x * 1.9, y: particle.y * 1.9, opacity: [0, 1, 0] }} transition={{ duration: reduceMotion ? 0 : 1.6, delay: particle.delay, repeat: Infinity }} />)}
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.7 }} className="relative max-w-lg">
                <div className="text-5xl text-[#ffe49a] drop-shadow-[0_0_20px_rgba(255,210,95,.9)]">ॐ</div>
                <h2 className="mt-5 font-serif text-3xl leading-tight text-[#ffedbf] sm:text-5xl">May Lord Nataraja<br />Bless This Celebration</h2>
                <p className="mt-7 font-serif text-lg leading-relaxed text-[#f5d99b] sm:text-xl">“May this Arangetram be filled with<br />Grace, Devotion, Rhythm,<br />and Divine Blessings.”</p>
                <div className="mx-auto mt-8 h-10 w-20 rounded-[100%_0_100%_0] bg-gradient-to-tr from-[#b36d1e] via-[#ffe29a] to-[#fff8d3] shadow-[0_0_30px_rgba(255,210,95,.8)]" />
              </motion.div>
            </motion.div>
          <motion.div key="curtains" className="pointer-events-none fixed inset-0 z-40 overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: phase === "curtains-closing" || phase === "welcome" || phase === "curtains-opening" ? 1 : 0 }} transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeInOut" }}>
              <motion.div className="absolute inset-y-0 left-0 w-1/2 border-r-4 border-[#d4a64f] bg-[linear-gradient(90deg,#3a0710,#7d2027_40%,#3b0710)] shadow-[inset_-14px_0_25px_rgba(0,0,0,.42)]" initial={{ x: "-100%" }} animate={{ x: phase === "curtains-opening" ? "-100%" : "0%" }} transition={{ duration: reduceMotion ? 0 : phase === "curtains-opening" ? 1.7 : 0.9, ease: "easeInOut" }} />
              <motion.div className="absolute inset-y-0 right-0 w-1/2 border-l-4 border-[#d4a64f] bg-[linear-gradient(270deg,#3a0710,#7d2027_40%,#3b0710)] shadow-[inset_14px_0_25px_rgba(0,0,0,.42)]" initial={{ x: "100%" }} animate={{ x: phase === "curtains-opening" ? "100%" : "0%" }} transition={{ duration: reduceMotion ? 0 : phase === "curtains-opening" ? 1.7 : 0.9, ease: "easeInOut" }} />
            </motion.div>
          <motion.div className="pointer-events-none fixed inset-0 z-[41] grid place-items-center px-6 text-center" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: phase === "welcome" ? 1 : 0, scale: phase === "welcome" ? 1 : 0.98 }} transition={{ duration: reduceMotion ? 0 : 0.55, ease: "easeInOut" }}>
            <div>
              <motion.p className="font-serif text-2xl font-semibold tracking-[0.08em] text-[#ffe6a0] drop-shadow-[0_0_18px_rgba(245,190,76,.78)] sm:text-4xl" animate={reduceMotion ? undefined : { textShadow: ["0 0 10px rgba(245,190,76,.45)", "0 0 25px rgba(245,190,76,.95)", "0 0 10px rgba(245,190,76,.45)"] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>✨ Welcome to Our Arangetram ✨</motion.p>
              <p className="mt-4 font-serif text-base italic text-[#f3d79b] sm:text-xl">Please enjoy this divine celebration.</p>
              {particles.slice(0, 9).map((particle) => <motion.i key={particle.id} className="absolute left-1/2 top-1/2 h-1 w-1 rounded-full bg-[#ffe39a]" animate={phase === "welcome" ? { x: particle.x * 1.5, y: particle.y * 1.5, opacity: [0, 1, 0] } : { opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 1.4, delay: particle.delay, repeat: Infinity, ease: "easeInOut" }} />)}
            </div>
          </motion.div>
        </>
      </div>

      <AnimatePresence>
  {isNoModalOpen && (
    <motion.div className="fixed inset-0 z-50 grid place-items-center bg-[#120205]/70 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="no-thanks-title" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <motion.div
  initial={{ opacity: 0, scale: 0.9, y: 16 }}
  animate={{ opacity: 1, scale: 1, y: 0 }}
  exit={{ opacity: 0, scale: 0.95 }}
  className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-[2rem] border border-[#e7bd65]/60 bg-[linear-gradient(145deg,#5c1721,#26070b)] p-7 text-center shadow-2xl">
        <motion.div animate={reduceMotion ? undefined : { y: [0, -6, 0], rotate: [0, -3, 3, 0] }} transition={{ duration: 2.5, repeat: Infinity }} className="mx-auto mb-4 grid h-24 w-32 place-items-center rounded-2xl border border-dashed border-[#f1cd7f]/60 bg-[linear-gradient(145deg,rgba(247,221,170,.25),rgba(111,32,31,.35))] px-3 text-center font-serif text-xs leading-relaxed tracking-[0.08em] text-[#ffe6a6]">Bharatanatyam Girl Illustration</motion.div>
        <span className="text-3xl">🥺</span>
        <h2 id="no-thanks-title" className="mt-2 font-serif text-3xl text-[#ffe6a6]">Awww...</h2>
        <p className="mt-4 font-serif leading-relaxed text-[#fff2d6]">We were truly hoping you would celebrate this beautiful milestone with us. Your presence would make our Arangetram even more special.</p>
        <p className="mt-3 font-serif italic text-[#eacb85]">We saved a special seat just for you... 🌸</p>
        <p className="mt-4 rounded-full bg-[#f2c970]/10 px-4 py-2 text-sm text-[#f7d889]">{noMessage}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <motion.button type="button" onClick={() => { setIsNoModalOpen(false); enterCelebration(); }} whileHover={reduceMotion ? undefined : { y: -3, scale: 1.025 }} whileTap={{ scale: 0.97 }} className="relative isolate flex-1 overflow-hidden rounded-full bg-gradient-to-r from-[#a9651c] via-[#f4cb70] to-[#9a5818] px-5 py-3 font-serif font-semibold text-[#451018] shadow-[0_10px_25px_rgba(229,174,74,0.35),0_0_18px_rgba(229,174,74,0.45)] transition-shadow hover:shadow-[0_14px_32px_rgba(241,190,83,0.55)]"><motion.span aria-hidden="true" className="absolute inset-y-0 -left-1/2 w-1/3 bg-white/45" animate={reduceMotion ? undefined : { x: ["0%", "520%"] }} transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1.2 }} /><span className="relative">🥺 Okay Fine... I&apos;ll Come ❤️</span></motion.button>
          <button type="button" onClick={() => setIsNoModalOpen(false)} className="flex-1 rounded-full border border-[#f2d58e]/50 bg-white/10 px-5 py-3 font-serif font-semibold text-[#fff0cf]">🙈 Let Me Think Again</button>
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
    </section>
  );
}
