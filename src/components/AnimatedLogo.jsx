"use client";

import { motion, useReducedMotion } from "motion/react";

// Rebuilt from splace-arch-logo.png so each piece can move independently.
// Coordinates match the original artwork (viewBox crops its white margin).
export const EASE = [0.76, 0, 0.24, 1];

// Arial/Helvetica Bold advance widths (per 1000 em), scaled to the wordmark width.
const GLYPHS = [["S", 667], ["P", 667], ["L", 611], ["A", 722], ["C", 722], ["E", 667], ["S", 667]];
const TEXT_X = 620;
const TEXT_WIDTH = 1140;
const UNIT = TEXT_WIDTH / GLYPHS.reduce((sum, [, width]) => sum + width, 0);
const LETTERS = GLYPHS.reduce((acc, [char, width]) => {
  const x = acc.length ? acc[acc.length - 1].x + acc[acc.length - 1].width : TEXT_X;
  return [...acc, { char, x, width: width * UNIT }];
}, []);

// Timeline (seconds)
const TYPE_START = 0.75; // squares are in place, typing begins
const TYPE_STEP = 0.11; // one letter every 110ms
const TYPE_END = TYPE_START + LETTERS.length * TYPE_STEP;
const SUBTITLE_START = TYPE_END + 0.15;
/** Total time for the logo to finish building, in ms (used by the page intro). */
export const LOGO_BUILD_MS = Math.round((SUBTITLE_START + 0.6) * 1000);

const SQUARE_TRAVEL = 177; // distance between the top and bottom rows of the mark
const CARET_WIDTH = 16;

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

// Typed out: each letter appears on its beat.
const letter = (index) => ({
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.01, delay: TYPE_START + index * TYPE_STEP } },
});

// Block caret: one per typing position, each shown only on its letter's beat,
// so it always sits exactly behind the last typed letter. The final one blinks out.
const CARET_POSITIONS = [TEXT_X - 6 - CARET_WIDTH, ...LETTERS.map(({ x, width }) => x + width + 6)].map((x) => x);
const caret = (index) => {
  const isLast = index === CARET_POSITIONS.length - 1;
  return {
    hidden: { opacity: 0 },
    visible: {
      // Leading 0 keeps it hidden through the delay (a keyframe list applies its first value immediately).
      opacity: isLast ? [0, 1, 1, 0, 0, 1, 1, 0] : [0, 1, 1, 0],
      transition: {
        delay: TYPE_START + (index - 1) * TYPE_STEP,
        duration: isLast ? 0.75 : TYPE_STEP,
        ease: "linear",
        times: isLast ? [0, 0.01, 0.3, 0.31, 0.6, 0.61, 0.9, 0.91] : [0, 0.01, 0.99, 1],
      },
    },
  };
};

const subtitle = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: SUBTITLE_START, ease: EASE } },
};

const fontStyle = { fontFamily: "Arial, Helvetica, sans-serif" };

/**
 * @param skipEntrance render fully built (e.g. after the page intro already played it)
 */
export default function AnimatedLogo({ className = "", skipEntrance = false }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.svg
      viewBox="100 110 1680 270"
      role="img"
      aria-label="SPLACES Architecture Studio"
      className={className}
      initial={reduceMotion || skipEntrance ? false : "hidden"}
      animate="visible"
      whileHover={reduceMotion ? undefined : "hover"}
      fill="currentColor"
    >
      <title>SPLACES Architecture Studio</title>

      {/* Mark */}
      <motion.rect x="237" y="125" width="236" height="237" variants={bigSquare} style={{ originX: 0, originY: 1 }} />
      <motion.g variants={enter({ x: -70 }, 0.35)}>
        <motion.rect x="118" y="302" width="60" height="60" variants={swap(-SQUARE_TRAVEL)} />
      </motion.g>
      <motion.g variants={enter({ y: -70 }, 0.5)}>
        <motion.rect x="535" y="125" width="60" height="60" variants={swap(SQUARE_TRAVEL)} />
      </motion.g>

      {/* Wordmark, typed out */}
      {LETTERS.map(({ char, x }, index) => (
        <motion.text key={`${char}-${index}`} x={x} y="302" variants={letter(index)} style={{ ...fontStyle, fontWeight: 700, fontSize: 246 }}>
          {char}
        </motion.text>
      ))}
      {skipEntrance || reduceMotion
        ? null
        : CARET_POSITIONS.map((x, index) => (
            <motion.rect key={`caret-${index}`} x={x} y="125" width={CARET_WIDTH} height="177" variants={caret(index)} />
          ))}

      <motion.text x="632" y="362" textLength="1113" lengthAdjust="spacing" variants={subtitle} style={{ ...fontStyle, fontWeight: 500, fontSize: 56 }}>
        ARCHITECTURE STUDIO
      </motion.text>
    </motion.svg>
  );
}
