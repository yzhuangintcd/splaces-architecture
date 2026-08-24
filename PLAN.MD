# Phase 1: Next.js Setup & Global Configuration

Run the setup commands in terminal to initialize the project and install animation dependencies.

``` plaintext

# 1. Create Next.js project with Tailwind CSS & App Router
npx create-next-app@latest splaces-architecture --javascript --tailwind --app

# 2. Enter project directory
cd splaces-architecture

# 3. Install Motion (Framer Motion) and Lenis for smooth scrolling
npm install motion @studio-freight/react-lenis lucide-react


```

Update app/layout.js to configure Google Fonts (Outfit for headings, Inter for body text) and wrap site with Lenis smooth scrolling:


```
import { Outfit, Inter } from "next/font/google";
import { ReactLenis } from "@studio-freight/react-lenis";
import "./globals.css";

const outfit = Outfit({ 
  subsets: ["latin"], 
  variable: "--font-outfit" 
});

const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter" 
});

export const metadata = {
  title: "SPLACES Architecture Studio",
  description: "The partner to bring your dream into reality.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <ReactLenis root>
        <body className="font-sans antialiased bg-white text-slate-900">
          {children}
        </body>
      </ReactLenis>
    </html>
  );
}


```

# Phase 2 Step-by-Step Component Build Plan

Build the website static layout component by component before adding Framer Motion scroll triggers.

- Step 1: Data File (/data/siteData.js)
    - Create a single data file containing mock paths for images, recent works, and mission/goals items. This prevents cluttering your JSX files with hardcoded text.
- Step 2: Navbar (/components/Navbar.jsx)
    - Mobile: Logo centered at top, links stacked horizontally or simple text buttons below.
    - Desktop: Logo on the left, "Home" and "Contact Us" links pinned to the right.
- Step 3: Hero Section (/components/Hero.jsx)
    - Left side/Top: Heading ("The partner to bring your dream into reality") + Eleanor Roosevelt quote ("The future belongs to those who believe in beauty of their dreams" ).
    - Bottom: Full-bleed main architectural render.
- Step 4: About Section (/components/About.jsx)
    - Left side/Bottom: Heading + body text + "Get in Touch" button.
    - Right side/Top: The overlapping photos (large living room photo with offset small bedroom photo in the top-right corner).
- Step 5: Pillars Section (/components/Pillars.jsx)
    - 3-column layout (grid-cols-1 md:grid-cols-3): Mission, Goals, and What We Do (Architecture, Urban, Interior, Landscape).
- Step 6: Recent Works Section (/components/Portfolio.jsx)
    - Grid of architectural renders: Commercial, Institutional, Residential.
- Step 7: Contact Section (/components/ContactForm.jsx)
    - Heading ("Let's Create Something Beautiful Together") + Form inputs (First name, Last name, Email, Phone, Message) + reCAPTCHA notice + "Send" button.
- Step 8: Footer (/components/Footer.jsx) 
    - Copyright text + Social Media icons (Facebook, Instagram, TikTok).

# Phase 3: Apple-Style Scroll Animations

Once the layout renders correctly on mobile and desktop views, enhance it with motion effects.

Create a wrapper for scroll reveals (/components/ScrollReveal.jsx):

```
"use client";
import { motion } from "motion/react";

export function FadeInUp({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
}

```

Create a component for the overlapping image parallax reveal (/components/ParallaxImages.jsx):

```
"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function OverlappingImages() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Small image slides down slightly as you scroll past
  const badgeY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <div ref={containerRef} className="relative w-full aspect-4/3">
      {/* Base Living Room Image */}
      <img
        src="/images/living-room.jpg"
        alt="Living Room"
        className="w-4/5 h-4/5 object-cover rounded-sm shadow-md"
      />
      {/* Animated Overlapping Bedroom Image */}
      <motion.div
        style={{ y: badgeY }}
        className="absolute top-0 right-0 w-1/2 h-1/2 shadow-xl border-4 border-white rounded-sm overflow-hidden"
      >
        <img
          src="/images/bedroom.jpg"
          alt="Bedroom"
          className="w-full h-full object-cover"
        />
      </motion.div>
    </div>
  );
}

```