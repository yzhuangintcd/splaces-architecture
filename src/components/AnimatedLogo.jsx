"use client";

import { motion, useReducedMotion } from "motion/react";

// Rebuilt from splace-arch-logo.png so each piece can move independently.
// Coordinates match the original artwork (viewBox crops its white margin).
const EASE = [0.76, 0, 0.24, 1];

// Arial/Helvetica Bold advance widths (per 1000 em), scaled to the wordmark width.
const GLYPHS = [["S", 667], ["P", 667], ["L", 611], ["A", 722], ["C", 722], ["E", 667], ["S", 667]];
const TEXT_X = 620;
const TEXT_WIDTH = 1140;
const UNIT = TEXT_WIDTH / GLYPHS.reduce((sum, [, width]) => sum + width, 0);
const LETTERS = GLYPHS.reduce((acc, [char, width]) => {
  const x = acc.length ? acc[acc.length - 1].x + acc[acc.length - 1].width : TEXT_X;
  return [...acc, { char, x, width: width * UNIT }];
}, []);

const SQUARE_TRAVEL = 177; // distance between the top and bottom rows of the mark

const bigSquare = {
  hidden: { scale: 0 },
  visible: { scale: 1, transition: { duration: 0.8, ease: EASE } },
};

const enter = (from, delay) => ({
  hidden: { ...from, opacity: 0 },
  visible: { x: 0, y: 0, opacity: 1, transition: { duration: 0.6, delay, ease: EASE } },
});

// On hover the two small squares trade places — a small "shift of space".
const swap = (distance) => ({
  visible: { y: 0, transition: { duration: 0.55, ease: EASE } },
  hover: { y: distance, transition: { duration: 0.55, ease: EASE } },
});

const letter = (index) => ({
  hidden: { y: 230 },
  visible: { y: 0, transition: { duration: 0.75, delay: 0.45 + index * 0.06, ease: EASE } },
});

const subtitle = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 1.05, ease: EASE } },
};

export default function AnimatedLogo({ className = "" }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.svg
      viewBox="100 110 1680 270"
      role="img"
      aria-label="SPLACES Architecture Studio"
      className={className}
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
      whileHover={reduceMotion ? undefined : "hover"}
      fill="currentColor"
    >
      <title>SPLACES Architecture Studio</title>
      <defs>
        <clipPath id="splaces-wordmark-clip">
          <rect x="600" y="110" width="1200" height="200" />
        </clipPath>
      </defs>

      {/* Mark */}
      <motion.rect x="237" y="125" width="236" height="237" variants={bigSquare} style={{ originX: 0, originY: 1 }} />
      <motion.g variants={enter({ x: -70 }, 0.35)}>
        <motion.rect x="118" y="302" width="60" height="60" variants={swap(-SQUARE_TRAVEL)} />
      </motion.g>
      <motion.g variants={enter({ y: -70 }, 0.5)}>
        <motion.rect x="535" y="125" width="60" height="60" variants={swap(SQUARE_TRAVEL)} />
      </motion.g>

      {/* Wordmark: letters rise from behind a mask */}
      <g clipPath="url(#splaces-wordmark-clip)">
        {LETTERS.map(({ char, x }, index) => (
          <motion.text
            key={`${char}-${index}`}
            x={x}
            y="302"
            variants={letter(index)}
            style={{ fontFamily: "Arial, Helvetica, sans-serif", fontWeight: 700, fontSize: 246 }}
          >
            {char}
          </motion.text>
        ))}
      </g>

      <motion.text
        x="632"
        y="362"
        textLength="1113"
        lengthAdjust="spacing"
        variants={subtitle}
        style={{ fontFamily: "Arial, Helvetica, sans-serif", fontWeight: 500, fontSize: 56 }}
      >
        ARCHITECTURE STUDIO
      </motion.text>
    </motion.svg>
  );
}
