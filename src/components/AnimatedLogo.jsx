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

// Timeline (seconds). The build itself is plain CSS (.logo-* in globals.css), so it starts
// with the first paint instead of waiting for the page's JavaScript.
const TYPE_START = 0.75; // squares are in place, typing begins
const TYPE_STEP = 0.11; // one letter every 110ms
const TYPE_END = TYPE_START + LETTERS.length * TYPE_STEP;
const SUBTITLE_START = TYPE_END + 0.15;
/** Total time for the logo to finish building, in ms (used by the page intro). */
export const LOGO_BUILD_MS = Math.round((SUBTITLE_START + 0.6) * 1000);

const SQUARE_TRAVEL = 177; // distance between the top and bottom rows of the mark
const CARET_WIDTH = 16;
// One caret per typing position, each shown only on its letter's beat; the last one blinks out.
const CARETS = [TEXT_X - 6 - CARET_WIDTH, ...LETTERS.map(({ x, width }) => x + width + 6)];

// On hover the two small squares trade places — a small "shift of space".
const swap = (distance) => ({
  rest: { y: 0, transition: { duration: 0.55, ease: EASE } },
  hover: { y: distance, transition: { duration: 0.55, ease: EASE } },
});

const fontStyle = { fontFamily: "Arial, Helvetica, sans-serif" };
const seconds = (value) => `${value.toFixed(2)}s`;

/**
 * @param build play the opening build (squares, typing, subtitle); otherwise render it finished
 */
export default function AnimatedLogo({ className = "", build = false }) {
  const reduceMotion = useReducedMotion();
  const step = (name, delay) => (build ? { className: name, style: { animationDelay: seconds(delay) } } : {});

  return (
    <motion.svg
      viewBox="100 110 1680 270"
      role="img"
      aria-label="SPLACES Architecture Studio"
      className={className}
      initial={false}
      animate="rest"
      whileHover={reduceMotion ? undefined : "hover"}
      fill="currentColor"
    >
      <title>SPLACES Architecture Studio</title>

      {/* Mark */}
      <g {...step("logo-grow", 0)}>
        <rect x="237" y="125" width="236" height="237" />
      </g>
      <g {...step("logo-from-left", 0.35)}>
        <motion.rect x="118" y="302" width="60" height="60" variants={swap(-SQUARE_TRAVEL)} />
      </g>
      <g {...step("logo-from-top", 0.5)}>
        <motion.rect x="535" y="125" width="60" height="60" variants={swap(SQUARE_TRAVEL)} />
      </g>

      {/* Wordmark, typed out */}
      {LETTERS.map(({ char, x }, index) => (
        <g key={`${char}-${index}`} {...step("logo-letter", TYPE_START + index * TYPE_STEP)}>
          <text x={x} y="302" style={{ ...fontStyle, fontWeight: 700, fontSize: 246 }}>{char}</text>
        </g>
      ))}
      {build
        ? CARETS.map((x, index) => {
            const last = index === CARETS.length - 1;
            return (
              <rect
                key={`caret-${index}`}
                x={x}
                y="125"
                width={CARET_WIDTH}
                height="177"
                className={last ? "logo-caret-last" : "logo-caret"}
                style={{ animationDelay: seconds(TYPE_START + (index - 1) * TYPE_STEP), animationDuration: seconds(last ? 0.75 : TYPE_STEP) }}
              />
            );
          })
        : null}

      <g {...step("logo-subtitle", SUBTITLE_START)}>
        <text x="632" y="362" textLength="1113" lengthAdjust="spacing" style={{ ...fontStyle, fontWeight: 500, fontSize: 56 }}>
          ARCHITECTURE STUDIO
        </text>
      </g>
    </motion.svg>
  );
}
