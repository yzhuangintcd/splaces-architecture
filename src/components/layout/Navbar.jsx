"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import AnimatedLogo, { EASE, LOGO_BUILD_MS } from "@/components/AnimatedLogo";
import { introImage } from "@/data/siteData";

const LINKS = [
  ["About", "#about"],
  ["Services", "#services"],
  ["Founders", "#founders"],
  ["Work", "#work"],
  ["Contact", "#contact"],
];

const INTRO_HOLD_MS = 450; // pause on the finished logo before it moves
// If the JavaScript still hasn't started by now, CSS has begun fading the intro out by itself.
// Keep in sync with the .intro-failsafe delay in globals.css.
const INTRO_DEADLINE_MS = 3500;
const LOGO_MOVE = { layout: { duration: 1, ease: EASE } };
const LOGO_SIZE = "w-[165px] md:w-[250px]";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  // intro: server-rendered, so the logo builds from the first paint, on every load
  // done: logo glides into the navbar · late: CSS already ended the intro, so no glide
  const [phase, setPhase] = useState("intro");
  const panelRef = useRef(null);
  const lenis = useLenis();

  useEffect(() => {
    // How long the intro has been on screen. No animation = reduced motion, where it is hidden.
    const elapsed = panelRef.current?.getAnimations()[0]?.currentTime ?? Infinity;
    const late = elapsed >= INTRO_DEADLINE_MS;

    // A reload normally jumps back to where the visitor was; the intro belongs to the top of the page.
    if (!late && !window.location.hash) {
      window.history.scrollRestoration = "manual";
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    const wait = late ? 0 : Math.max(0, LOGO_BUILD_MS + INTRO_HOLD_MS - elapsed);
    const timer = window.setTimeout(() => {
      setPhase(late ? "late" : "done");
      window.history.scrollRestoration = "auto";
    }, wait);
    return () => window.clearTimeout(timer);
  }, []);

  // Hold the page still while the intro plays or the menu is open.
  const locked = phase === "intro" || isOpen;
  useEffect(() => {
    document.documentElement.style.overflow = locked ? "hidden" : "";
    if (locked) lenis?.stop();
    else lenis?.start();
  }, [locked, lenis]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const intro = phase === "intro";

  return (
    <>
      {/* Intro backdrop: fades away as the logo travels to the navbar */}
      <AnimatePresence>
        {intro ? (
          <motion.div
            key="intro-backdrop"
            ref={panelRef}
            aria-hidden="true"
            className="intro-failsafe fixed inset-0 z-[100] bg-stone-900"
            exit={{ opacity: 0, transition: { duration: 0.8, delay: 0.25, ease: EASE } }}
          >
            {/* The navy tint keeps the white logo readable; raise /60 to darken. */}
            <img src={introImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-stone-900/60" />
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Intro logo, centred and large. Shares layoutId with the navbar logo, so it glides into place. */}
      {intro ? (
        <div className="intro-failsafe pointer-events-none fixed inset-0 z-[120] flex items-center justify-center px-6 text-white">
          <motion.div layoutId="site-logo" transition={LOGO_MOVE} className="w-[min(82vw,880px)]">
            <AnimatedLogo className="h-auto w-full" build />
          </motion.div>
        </div>
      ) : null}

      <header className="absolute inset-x-0 top-0 z-[110] mx-auto flex max-w-[1600px] items-center justify-between px-6 py-7 text-white md:px-12 md:py-9">
        <Link href="/" className={`relative z-30 inline-flex items-center ${LOGO_SIZE}`} aria-label="SPLACES home">
          {intro ? (
            // Hidden while the intro plays; CSS reveals it if the JavaScript never arrives.
            <span className="intro-late w-full">
              <AnimatedLogo className="h-auto w-full" />
            </span>
          ) : (
            <motion.div layoutId={phase === "done" ? "site-logo" : undefined} transition={LOGO_MOVE} className="w-full">
              <AnimatedLogo className="h-auto w-full" />
            </motion.div>
          )}
        </Link>
        <motion.button
          type="button"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setIsOpen((open) => !open)}
          className="relative z-30 flex items-center gap-3 text-xs uppercase tracking-[0.16em]"
          initial={false}
          animate={{ opacity: intro ? 0 : 1 }}
          transition={{ duration: 0.6, delay: intro ? 0 : 0.6 }}
        >
          {isOpen ? "Close" : "Menu"} {isOpen ? <X size={18} /> : <Menu size={18} />}
        </motion.button>
        {isOpen ? (
          // Fixed to the screen, not the header, so it covers any width; the links keep the page margin.
          <nav className="fixed inset-0 z-20 overflow-y-auto bg-stone-950">
            <div className="mx-auto flex min-h-full max-w-[1600px] flex-col justify-center gap-5 px-6 py-28 text-5xl md:px-12 md:text-7xl">
              {LINKS.map(([label, href]) => (
                <Link key={href} href={href} onClick={() => setIsOpen(false)} className="display-font w-fit tracking-[-0.04em] text-white transition-colors hover:text-emerald-300">
                  {label}
                </Link>
              ))}
            </div>
          </nav>
        ) : null}
      </header>
    </>
  );
}
