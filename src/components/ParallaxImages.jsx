"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { aboutImages } from "@/data/siteData";

// A single image that drifts gently inside its frame as the page scrolls.
export default function OverlappingImages() {
  const containerRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], reduceMotion ? ["0%", "0%"] : ["-6%", "6%"]);

  return (
    <div ref={containerRef} className="relative aspect-[4/3] w-full overflow-hidden">
      <motion.img
        src={aboutImages.main}
        loading="lazy"
        alt={aboutImages.alt}
        style={{ y: imageY }}
        className="absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover"
      />
    </div>
  );
}
