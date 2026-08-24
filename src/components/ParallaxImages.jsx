"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { aboutImages } from "@/data/siteData";

export default function OverlappingImages() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const bedroomY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <div ref={containerRef} className="relative aspect-[4/3] w-full">
      <img src={aboutImages.livingRoom} alt="Warm, light-filled living room" className="h-4/5 w-4/5 object-cover" />
      <motion.div style={{ y: bedroomY }} className="absolute right-0 top-0 h-1/2 w-1/2 overflow-hidden border-4 border-stone-50 shadow-xl">
        <img src={aboutImages.bedroom} alt="Quiet bedroom interior" className="h-full w-full object-cover" />
      </motion.div>
    </div>
  );
}