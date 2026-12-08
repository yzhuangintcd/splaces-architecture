"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useState } from "react";

// A solid circle that inverts the colours beneath it, so it stays visible on
// light and dark areas alike. It grows over anything interactive.
// data-cursor="Label" turns it into a larger solid circle with a label (e.g. "View").
const INTERACTIVE = "a, button, label, select, [role='button'], [data-cursor]";
const TEXT_FIELDS = "input, textarea, [contenteditable='true']";

const SIZE = { idle: 14, hover: 46, label: 88 };

export default function SiteCursor() {
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [target, setTarget] = useState({ state: "idle", label: "" });

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const spring = reduceMotion ? { stiffness: 2000, damping: 100 } : { stiffness: 600, damping: 40, mass: 0.4 };
  const cursorX = useSpring(x, spring);
  const cursorY = useSpring(y, spring);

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
  const size = SIZE[state] ?? SIZE.idle;
  const springy = { type: "spring", stiffness: 320, damping: 26 };

  return (
    <>
      {/* Inverting circle. mix-blend-mode sits on this outermost fixed element so it
          blends with the page itself: on the off-white sections it reads as near-black,
          over dark photos it reads as light. */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[99999]" style={{ mixBlendMode: "difference" }}>
        <motion.div className="absolute left-0 top-0" style={{ x: cursorX, y: cursorY }}>
          <motion.div
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
            animate={{ width: size, height: size, opacity: shown && !labelled ? 1 : 0, scale: pressed ? 0.8 : 1 }}
            transition={springy}
          />
        </motion.div>
      </div>

      {/* Solid layer for labelled targets, so the text stays legible over photos. */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[99999]">
        <motion.div className="absolute left-0 top-0" style={{ x: cursorX, y: cursorY }}>
          <motion.div
            className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--dark-blue)] text-sm text-[var(--cream)]"
            initial={false}
            animate={{ width: labelled ? SIZE.label : SIZE.idle, height: labelled ? SIZE.label : SIZE.idle, opacity: shown && labelled ? 1 : 0 }}
            transition={springy}
          >
            {label}
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}
