"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useState } from "react";

// The cursor borrows the SPLACES mark: a small solid square inside a square frame.
// Hover over anything interactive and the frame opens up around it.
// data-cursor="Label" turns it into a solid square with a label (e.g. "View").
const INTERACTIVE = "a, button, label, select, [role='button'], [data-cursor]";
const TEXT_FIELDS = "input, textarea, [contenteditable='true']";

const FRAME = { idle: 30, hover: 56, label: 92 };

export default function SiteCursor() {
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [target, setTarget] = useState({ state: "idle", label: "" });

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const spring = reduceMotion ? { stiffness: 2000, damping: 100 } : { stiffness: 420, damping: 36, mass: 0.6 };
  const frameX = useSpring(x, spring);
  const frameY = useSpring(y, spring);

  useEffect(() => {
    const pointerQuery = window.matchMedia("(pointer: fine)");
    const update = () => setEnabled(pointerQuery.matches);
    update();
    pointerQuery.addEventListener("change", update);
    return () => pointerQuery.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    const onMove = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
    };
    const onOver = (event) => {
      const element = event.target instanceof Element ? event.target : null;
      if (element?.closest(TEXT_FIELDS)) {
        setTarget({ state: "text", label: "" });
        return;
      }
      const interactive = element?.closest(INTERACTIVE);
      const label = interactive?.getAttribute("data-cursor") || "";
      const state = interactive ? (label ? "label" : "hover") : "idle";
      setTarget((current) => (current.state === state && current.label === label ? current : { state, label }));
    };
    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerover", onOver);
    root.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      root.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const { state, label } = target;
  const shown = visible && state !== "text";
  const labelled = state === "label";
  const frameSize = FRAME[state] ?? FRAME.idle;
  const springy = { type: "spring", stiffness: 320, damping: 28 };

  return (
    <>
      {/* Inverting layer. mix-blend-mode sits on this outermost fixed element so it
          blends with the page itself: white inverted over cream reads as the brand's
          dark blue, and over dark blue it reads as cream. */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[99999]" style={{ mixBlendMode: "difference" }}>
        <motion.div className="absolute left-0 top-0" style={{ x: frameX, y: frameY }}>
          <motion.div
            className="absolute -translate-x-1/2 -translate-y-1/2 border border-white"
            animate={{
              width: frameSize,
              height: frameSize,
              opacity: shown && !labelled ? 1 : 0,
              scale: pressed ? 0.85 : 1,
            }}
            transition={springy}
          />
        </motion.div>
        <motion.div className="absolute left-0 top-0" style={{ x, y }}>
          <motion.div
            className="absolute h-[6px] w-[6px] -translate-x-1/2 -translate-y-1/2 bg-white"
            animate={{ scale: shown && state === "idle" ? 1 : 0 }}
            transition={{ duration: 0.18 }}
          />
        </motion.div>
      </div>

      {/* Solid layer for labelled targets, so the text stays legible over photos. */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[99999]">
        <motion.div className="absolute left-0 top-0" style={{ x: frameX, y: frameY }}>
          <motion.div
            className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-[var(--dark-blue)] text-sm text-[var(--cream)]"
            initial={false}
            animate={{
              width: labelled ? FRAME.label : FRAME.idle,
              height: labelled ? FRAME.label : FRAME.idle,
              opacity: shown && labelled ? 1 : 0,
            }}
            transition={springy}
          >
            {label}
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}