import { ReactLenis } from "lenis/react";
import { Bodoni_Moda } from "next/font/google";
import SiteCursor from "@/components/AnimatedCursor";
import "./globals.css";

const headingFont = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata = {
  title: "SPLACES Architecture Studio",
  description: "The partner to bring your dream into reality.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <ReactLenis root>
        <body
          className={`${headingFont.variable} min-h-full bg-stone-50 font-sans text-stone-900 antialiased`}
        >
          <SiteCursor />
          {children}
        </body>
      </ReactLenis>
    </html>
  );
}
