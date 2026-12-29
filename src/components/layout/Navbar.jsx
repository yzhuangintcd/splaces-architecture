"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { useEffect, useState } from "react";
import AnimatedLogo, { EASE, LOGO_BUILD_MS } from "@/components/AnimatedLogo";
import { introImage } from "@/data/siteData";

const LINKS = [
  ["About", "#about"],
  ["Services", "#services"],
  ["Founders", "#founders"],
  ["Work", "#work"],
  ["Contact", "#contact"],
];

const INTRO_KEY = "splaces-intro-seen"; // intro plays once per browser session
const INTRO_HOLD_MS = 450; // pause on the finished logo before it moves
// If the page's JavaScript starts later than this (slow connection), skip the intro
// instead of making visitors wait. Keep in sync with the .intro-failsafe delay in globals.css.
const INTRO_DEADLINE_MS = 2500;
const LOGO_MOVE = { layout: { duration: 1, ease: EASE } };
const LOGO_SIZE = "w-[165px] md:w-[250px]";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  // pending: server-rendered start (dark panel; fades out on its own via CSS if JS is slow)
  // intro: logo building full-screen · done: logo in the navbar
  const [phase, setPhase] = useState("pending");
  const lenis = useLenis();

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(INTRO_KEY) === "1";
    } catch {}
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lateStart = performance.now() > INTRO_DEADLINE_MS;

    if (seen || reduceMotion || lateStart) {
      setPhase("done");
      return undefined;
    }

    setPhase("intro");
    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {}
      setPhase("done");
    }, LOGO_BUILD_MS + INTRO_HOLD_MS);
    return () => window.clearTimeout(timer);
  }, []);

  // Hold the page still while the intro plays.
  useEffect(() => {
    const root = document.documentElement;
    if (phase === "done") {
      root.style.overflow = "";
      lenis?.start();
    } else {
      root.style.overflow = "hidden";
      lenis?.stop();
    }
  }, [phase, lenis]);

  const done = phase === "done";

  return (
    <>
      {/* Intro backdrop: fades away as the logo travels to the navbar */}
      <AnimatePresence>
        {!done ? (
          <motion.div
            key="intro-backdrop"
            aria-hidden="true"
            className={`${phase === "pending" ? "intro-failsafe " : ""}fixed inset-0 z-[100] bg-stone-900`}
            exit={{ opacity: 0, transition: { duration: 0.8, delay: 0.25, ease: EASE } }}
          >
            {/* The navy tint keeps the white logo readable; raise /60 to darken. */}
            <img src={introImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-stone-900/60" />
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Intro logo, centred and large. Shares layoutId with the navbar logo, so it glides into place. */}
      {phase === "intro" ? (
        <div className="pointer-events-none fixed inset-0 z-[120] flex items-center justify-center px-6 text-white">
          <motion.div layoutId="site-logo" transition={LOGO_MOVE} className="w-[min(82vw,880px)]">
            <AnimatedLogo className="h-auto w-full" />
          </motion.div>
        </div>
      ) : null}

      <header className="absolute inset-x-0 top-0 z-[110] mx-auto flex max-w-[1600px] items-center justify-between px-6 py-7 text-white md:px-12 md:py-9">
        <Link href="/" className={`inline-flex items-center ${LOGO_SIZE}`} aria-label="SPLACES home">
          {done ? (
            <motion.div layoutId="site-logo" transition={LOGO_MOVE} className="w-full">
              <AnimatedLogo className="h-auto w-full" skipEntrance />
            </motion.div>
          ) : phase === "pending" ? (
            // Server-rendered and fully built, so the navbar is complete even if the intro never runs.
            <AnimatedLogo className="h-auto w-full" skipEntrance />
          ) : (
            <span className="block aspect-[1680/270] w-full" />
          )}
        </Link>
        <motion.button
          type="button"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setIsOpen((open) => !open)}
          className="relative z-30 flex items-center gap-3 text-xs uppercase tracking-[0.16em]"
          initial={false}
          animate={{ opacity: done ? 1 : 0 }}
          transition={{ duration: 0.6, delay: done ? 0.6 : 0 }}
        >
          {isOpen ? "Close" : "Menu"} {isOpen ? <X size={18} /> : <Menu size={18} />}
        </motion.button>
        {isOpen ? (
          <nav className="absolute inset-x-0 top-0 -z-10 flex min-h-[100svh] flex-col justify-center gap-5 bg-stone-950 px-6 text-5xl md:px-12 md:text-7xl">
            {LINKS.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setIsOpen(false)} className="display-font tracking-[-0.04em] text-white transition-colors hover:text-emerald-300">
                {label}
              </Link>
            ))}
          </nav>
        ) : null}
      </header>
    </>
  );
}
